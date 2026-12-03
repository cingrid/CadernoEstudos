import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router'
import { buscar, criar, excluir, ligarAula, moduloDaAula, salvar, soltarAula } from './apiAdmin'
import { nomeDoTipo } from '../api'
import EditorVisual from './EditorVisual'
import CampoCapa from './CampoCapa'
import EscolhaDoModulo from './EscolhaDoModulo'
import { paraSlug } from './slug'

const vazia = { tipo: 'POST', status: 'RASCUNHO', titulo: '', slug: '', resumo: '', conteudo: '', capa: null }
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

  useEffect(() => {
    if (!id) return
    const controle = new AbortController()
    Promise.all([buscar(id, controle.signal), moduloDaAula(id, controle.signal)])
      .then(([p, modulo]) => {
        const atual = modulo && { cursoId: modulo.cursoId, numero: modulo.numero }
        setForm({ ...p, resumo: p.resumo ?? '' })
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
    setSalvando(true)
    setErro(null)
    const dados = {
      tipo: form.tipo, status, titulo: form.titulo.trim(), slug: form.slug,
      resumo: form.resumo.trim() || null, conteudo: form.conteudo, capa: form.capa ?? null,
    }
    try {
      if (id) {
        const salva = await salvar(id, dados)
        setForm({ ...salva, resumo: salva.resumo ?? '' })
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

        <div className="campo" style={{ marginTop: 16 }}>Conteúdo
          <EditorVisual valor={form.conteudo} aoMudar={(conteudo) => { setForm((atual) => ({ ...atual, conteudo })); setAviso(null) }} />
        </div>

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
