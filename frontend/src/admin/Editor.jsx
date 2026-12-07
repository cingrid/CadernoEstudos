import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router'
import { buscar, criar, excluir, ligarAula, moduloDaAula, salvar, soltarAula } from './apiAdmin'
import { nomeDoTipo } from '../api'
import Conteudo from '../components/Conteudo'
import { importarArquivo, TIPOS_IMPORTAVEIS } from './importar'
import EditorVisual from './EditorVisual'
import CampoCapa from './CampoCapa'
import EscolhaDoModulo from './EscolhaDoModulo'
import CampoExercicios from './CampoExercicios'
import { lerExercicios } from '../exercicios'
import { paraSlug } from './slug'

const vazia = { tipo: 'POST', status: 'RASCUNHO', titulo: '', slug: '', resumo: '', conteudo: '', capa: null, exerciciosTexto: '' }
// O formulário guarda os exercícios como texto (o que está no campo); a API, como objeto.
const doServidor = (p) => ({ ...p, resumo: p.resumo ?? '', exerciciosTexto: p.exercicios ? JSON.stringify(p.exercicios, null, 2) : '' })
const mesmoModulo = (a, b) => a?.cursoId === b?.cursoId && a?.numero === b?.numero

const mensagemDeErro = (e) => ({
  400: 'Confira os campos: título, slug e conteúdo são obrigatórios, e o slug só aceita letras minúsculas, números e hífens.',
  401: 'Sua sessão expirou. Entre de novo em outra aba e tente salvar outra vez; o texto continua aqui.',
  404: 'Esta publicação não existe mais.',
  409: 'Esse slug já está em uso por outra publicação.',
}[e.status] ?? 'Não foi possível salvar agora.')

export default function EditorDaRota() {
  const { id } = useParams()
  return <Editor key={id ?? 'nova'} id={id} />
}

function Editor({ id }) {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [params] = useSearchParams()
  const [form, setForm] = useState(id ? null : { ...vazia, tipo: params.get('tipo') === 'AULA' ? 'AULA' : vazia.tipo })
  // O módulo escolhido no formulário e o que está gravado no banco.
  const doLink = params.get('curso') ? { cursoId: Number(params.get('curso')), numero: Number(params.get('modulo')) || null } : null
  const [destino, setDestino] = useState(id ? null : doLink)
  const [destinoGravado, setDestinoGravado] = useState(null)
  const [slugManual, setSlugManual] = useState(Boolean(id))
  const [aviso, setAviso] = useState(state?.aviso ?? null)
  const [erro, setErro] = useState(null)
  const [salvando, setSalvando] = useState(false)
  // Prévia: mostra o texto como fica no site. versao remonta o editor quando o conteúdo é trocado por inteiro (importação).
  const [previa, setPrevia] = useState(false)
  const [versao, setVersao] = useState(0)
  const [importacao, setImportacao] = useState(null)
  const seletorImportacao = useRef(null)

  useEffect(() => {
    if (!id) return
    const controle = new AbortController()
    Promise.all([buscar(id, controle.signal), moduloDaAula(id, controle.signal)])
      .then(([p, modulo]) => {
        const atual = modulo && { cursoId: modulo.cursoId, numero: modulo.numero }
        setForm(doServidor(p))
        setDestino(atual)
        setDestinoGravado(atual)
      })
      .catch((e) => { if (e.name !== 'AbortError') setErro(mensagemDeErro(e)) })
    return () => controle.abort()
  }, [id])

  if (!form) return <main className="container hero">{erro ? <p className="erro">{erro}</p> : <p className="texto-3">Carregando…</p>}</main>

  const mudar = (campo) => (evento) => {
    const valor = evento.target.value
    setForm((atual) => {
      const novo = { ...atual, [campo]: valor }
      if (campo === 'titulo' && !slugManual) novo.slug = paraSlug(valor)
      return novo
    })
    setAviso(null)
  }

  async function gravar(status) {
    if (!form.conteudo.trim()) {
      setErro('Escreva o conteúdo antes de salvar.')
      return
    }
    const exercicios = form.tipo === 'AULA' ? lerExercicios(form.exerciciosTexto) : { dados: null }
    if (exercicios.erros) {
      setErro(`Os exercícios têm um problema: ${exercicios.erros[0]}`)
      return
    }
    setSalvando(true)
    setErro(null)
    const dados = {
      tipo: form.tipo, status, titulo: form.titulo.trim(), slug: form.slug,
      resumo: form.resumo.trim() || null, conteudo: form.conteudo, capa: form.capa ?? null,
      exercicios: exercicios.dados,
    }
    try {
      if (id) {
        const salva = await salvar(id, dados)
        setForm(doServidor(salva))
        if (!(await gravarModulo(salva.id))) return
        setAviso(status === 'PUBLICADO' ? 'Salva e publicada.' : 'Salva como rascunho.')
      } else {
        const criada = await criar(dados)
        if (!(await gravarModulo(criada.id))) {
          navigate(`/admin/publicacoes/${criada.id}`, { replace: true })
          return
        }
        navigate(`/admin/publicacoes/${criada.id}`, { replace: true, state: { aviso: status === 'PUBLICADO' ? 'Criada e publicada.' : 'Rascunho criado.' } })
      }
    } catch (e) {
      setErro(mensagemDeErro(e))
    } finally {
      setSalvando(false)
    }
  }

  // Depois de salvar a publicação, coloca (ou tira) a aula do módulo escolhido.
  async function gravarModulo(aulaId) {
    const quer = form.tipo === 'AULA' && destino?.cursoId && destino?.numero ? destino : null
    try {
      if (quer && !mesmoModulo(quer, destinoGravado)) await ligarAula(aulaId, quer.cursoId, quer.numero)
      if (!quer && destinoGravado) await soltarAula(aulaId)
      setDestinoGravado(quer)
      return true
    } catch (e) {
      setErro(`A publicação foi salva, mas não entrou no módulo: ${e.detalhe ?? 'tente salvar de novo.'}`)
      return false
    }
  }

  async function aoImportar(evento) {
    const arquivo = evento.target.files[0]
    if (!arquivo) return
    if (form.conteudo.trim() && !window.confirm(`Trocar o conteúdo atual pelo de "${arquivo.name}"? (Nada é salvo até você clicar em Publicar ou Salvar.)`)) return
    setImportacao({ andamento: `Lendo ${arquivo.name}…` })
    setErro(null)
    setAviso(null)
    try {
      const { titulo, conteudo, imagens, avisos, flashcards } = await importarArquivo(arquivo, (andamento) => setImportacao({ andamento }), { comFlashcards: form.tipo === 'AULA' })
      setForm((atual) => {
        const novo = { ...atual, conteudo }
        if (flashcards.length) {
          // Os flashcards do arquivo substituem os da aula; o quiz que já estava no JSON fica.
          const quiz = lerExercicios(atual.exerciciosTexto).dados?.quiz ?? []
          novo.exerciciosTexto = JSON.stringify({ quiz, flashcards }, null, 2)
        }
        if (titulo && !atual.titulo.trim()) {
          novo.titulo = titulo.slice(0, 200)
          if (!slugManual) novo.slug = paraSlug(titulo)
        }
        return novo
      })
      setVersao((v) => v + 1)
      setPrevia(true)
      const detalhes = [flashcards.length && `${flashcards.length} ${flashcards.length === 1 ? 'flashcard criado' : 'flashcards criados'}`, imagens && `${imagens} ${imagens === 1 ? 'imagem enviada' : 'imagens enviadas'}`, avisos && `${avisos} trecho(s) com formatação que não deu para trazer`].filter(Boolean).join(' · ')
      setImportacao({ arquivo: arquivo.name, detalhes })
    } catch (e) {
      setImportacao({ erro: e.status === 401 ? 'Sua sessão expirou; entre de novo para enviar as imagens do documento.' : `Não foi possível importar "${arquivo.name}". ${e.message ?? ''}` })
    }
  }

  async function aoExcluir() {
    if (!window.confirm(`Excluir "${form.titulo}"? Isso não pode ser desfeito.`)) return
    try {
      await excluir(id)
      navigate('/admin', { replace: true })
    } catch (e) {
      setErro(mensagemDeErro(e))
    }
  }

  const aoEnviar = (evento) => {
    evento.preventDefault()
    gravar(evento.nativeEvent.submitter?.value ?? form.status)
  }

  const publicada = id && form.status === 'PUBLICADO'

  return (
    <main className="container editor">
      <p className="texto-3" style={{ margin: '0 0 8px' }}><Link to="/admin" style={{ color: 'var(--link)' }}>← Publicações</Link></p>
      <div className="secao-topo">
        <h2 style={{ fontSize: 32, letterSpacing: '-0.02em' }}>{id ? 'Editar publicação' : 'Nova publicação'}</h2>
        {publicada && <Link to={`/publicacoes/${form.slug}`} style={{ color: 'var(--link)', fontSize: 15 }}>Ver no site →</Link>}
      </div>

      <div className={params.get('importar') ? 'importacao destaque' : 'importacao'}>
        <button type="button" className={params.get('importar') ? 'botao' : 'botao botao-2'} disabled={Boolean(importacao?.andamento)}
          onClick={() => { seletorImportacao.current.value = ''; seletorImportacao.current.click() }}>Importar arquivo</button>
        <span className="texto-3">.md ou .docx (Word). O arquivo vira o conteúdo do editor, abre na prévia e só vai para o site quando você publicar.</span>
        <input ref={seletorImportacao} type="file" accept={TIPOS_IMPORTAVEIS} hidden onChange={aoImportar} />
      </div>
      {importacao?.andamento && <p className="aviso" role="status">{importacao.andamento}</p>}
      {importacao?.erro && <p className="erro">{importacao.erro}</p>}
      {importacao?.arquivo && (
        <p className="aviso" role="status">Importado de <strong>{importacao.arquivo}</strong>{importacao.detalhes && ` · ${importacao.detalhes}`}. Revise a prévia, ajuste no editor e publique quando estiver bom. Nada foi salvo ainda.</p>
      )}

      <form onSubmit={aoEnviar}>
        <div className="editor-campos">
          <label className="campo" style={{ flex: '3 1 320px' }}>Título
            <input value={form.titulo} onChange={mudar('titulo')} maxLength={200} required />
          </label>
          <label className="campo" style={{ flex: '1 1 160px' }}>Tipo
            <select value={form.tipo} onChange={mudar('tipo')}>
              {Object.entries(nomeDoTipo).map(([valor, nome]) => <option key={valor} value={valor}>{nome}</option>)}
            </select>
          </label>
          <label className="campo" style={{ flex: '1 1 100%' }}>Slug (endereço)
            <input className="mono" value={form.slug} maxLength={200} required pattern="[a-z0-9]+(-[a-z0-9]+)*"
              onChange={(e) => { setSlugManual(true); mudar('slug')(e) }} />
            <small className="texto-3">/publicacoes/{form.slug || '…'}</small>
          </label>
          {form.tipo === 'AULA' && (
            <EscolhaDoModulo aulaId={id ? Number(id) : null} destino={destino} aoMudar={(d) => { setDestino(d); setAviso(null) }} />
          )}
          <label className="campo" style={{ flex: '1 1 100%' }}>Resumo
            <input value={form.resumo} onChange={mudar('resumo')} maxLength={500} />
          </label>
          <CampoCapa valor={form.capa} aoMudar={(capa) => { setForm((atual) => ({ ...atual, capa })); setAviso(null) }} />
        </div>

        <div className="campo" style={{ marginTop: 16 }}>
          <span className="abas-conteudo" role="tablist" aria-label="Conteúdo">
            Conteúdo
            <button type="button" role="tab" aria-selected={!previa} className={previa ? 'aba' : 'aba ativa'} onClick={() => setPrevia(false)}>Editar</button>
            <button type="button" role="tab" aria-selected={previa} className={previa ? 'aba ativa' : 'aba'} onClick={() => setPrevia(true)}>Prévia</button>
          </span>
          <div hidden={previa}>
            <EditorVisual key={versao} valor={form.conteudo} comExercicios={form.tipo === 'AULA'}
              aoMudar={(conteudo) => { setForm((atual) => ({ ...atual, conteudo })); setAviso(null) }} />
          </div>
          {previa && (
            <div className="previa publicacao">
              <h1>{form.titulo || 'Sem título'}</h1>
              {form.resumo && <p className="lead">{form.resumo}</p>}
              {form.capa && <img src={form.capa} alt="" className="capa-grande" />}
              <article className="markdown">
                <Conteudo exercicios={form.tipo === 'AULA' ? lerExercicios(form.exerciciosTexto).dados : null}>{form.conteudo}</Conteudo>
              </article>
            </div>
          )}
        </div>

        {form.tipo === 'AULA' && (
          <CampoExercicios texto={form.exerciciosTexto} aoMudar={(exerciciosTexto) => { setForm((atual) => ({ ...atual, exerciciosTexto })); setAviso(null) }} />
        )}

        {erro && <p className="erro">{erro}</p>}
        {aviso && <p className="aviso">{aviso}</p>}

        <div className="botoes" style={{ marginTop: 24 }}>
          {publicada ? (
            <>
              <button type="submit" value="PUBLICADO" className="botao" disabled={salvando}>Salvar alterações</button>
              <button type="submit" value="RASCUNHO" className="botao botao-2" disabled={salvando}>Voltar para rascunho</button>
            </>
          ) : (
            <>
              <button type="submit" value="PUBLICADO" className="botao" disabled={salvando}>Publicar</button>
              <button type="submit" value="RASCUNHO" className="botao botao-2" disabled={salvando}>Salvar rascunho</button>
            </>
          )}
          {id && <button type="button" className="botao botao-perigo" onClick={aoExcluir} disabled={salvando}>Excluir</button>}
        </div>
      </form>
    </main>
  )
}
