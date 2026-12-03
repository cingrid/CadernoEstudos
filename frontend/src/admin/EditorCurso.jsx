import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { buscarCurso, criarCurso, listarAulas, salvarCurso } from './apiAdmin'
import { paraSlug } from './slug'
import CampoCapa from './CampoCapa'

const cores = ['#cfe3ff', '#d5f0e3', '#ffe3c7', '#f3d9fa', '#fff1b8', '#ffd6d6', '#d6f2f7', '#e3e0ff', '#e8f5c8', '#ffdfee', '#dbe7f0', '#f7e4d0', '#d9f0ff']
const vazio = { slug: '', titulo: '', stack: '', chamada: '', resumo: '', sobre: '', capa: null, modulos: [] }
const dois = (n) => String(n).padStart(2, '0')

// Cada módulo ganha uma chave local, para o React não confundir as linhas ao reordenar.
let proximaChave = 1
const comChave = (m) => ({ ...m, chave: proximaChave++ })
const paraFormulario = (curso) => ({
  ...curso,
  modulosGravados: curso.modulos.length, // "Escrever aula" só para módulos que já existem no banco
  modulos: curso.modulos.map((m) => comChave({
    titulo: m.titulo, descricao: m.descricao ?? '', duracao: m.duracao ?? '', cor: m.cor, publicacaoId: m.publicacaoId,
  })),
  ...Object.fromEntries(['stack', 'chamada', 'resumo', 'sobre'].map((c) => [c, curso[c] ?? ''])),
})

// O motivo escrito pelo back-end (ex.: "“Primeiro post” não é do tipo Aula") vale mais que uma mensagem genérica.
function mensagemDeErro(e) {
  if ((e.status === 400 || e.status === 409) && e.detalhe && e.detalhe !== 'Invalid request content.') return e.detalhe
  return {
    400: 'Confira os campos: título e slug do curso e o título de cada módulo são obrigatórios.',
    401: 'Sua sessão expirou. Entre de novo em outra aba e tente salvar outra vez; as alterações continuam aqui.',
    404: 'Este curso não existe mais.',
    409: 'Esse slug já está em uso por outro curso.',
  }[e.status] ?? 'Não foi possível salvar agora.'
}

export default function EditorCursoDaRota() {
  const { id } = useParams()
  return <EditorCurso key={id ?? 'novo'} id={id} />
}

function EditorCurso({ id }) {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [form, setForm] = useState(id ? null : vazio)
  const [aulas, setAulas] = useState([])
  const [slugManual, setSlugManual] = useState(Boolean(id))
  const [aviso, setAviso] = useState(state?.aviso ?? null)
  const [erro, setErro] = useState(null)
  const [salvando, setSalvando] = useState(false)

  useEffect(() => {
    const controle = new AbortController()
    Promise.all([id ? buscarCurso(id, controle.signal) : null, listarAulas(controle.signal)])
      .then(([curso, lista]) => {
        if (curso) setForm(paraFormulario(curso))
        setAulas(lista)
      })
      .catch((e) => { if (e.name !== 'AbortError') setErro(mensagemDeErro(e)) })
    return () => controle.abort()
  }, [id])

  if (!form) return <main className="container hero">{erro ? <p className="erro">{erro}</p> : <p className="texto-3">Carregando…</p>}</main>

  const alterar = (mudanca) => { setForm((atual) => ({ ...atual, ...mudanca(atual) })); setAviso(null) }
  const mudar = (campo) => (e) => {
    const valor = e.target.value
    alterar(() => ({ [campo]: valor, ...(campo === 'titulo' && !slugManual && { slug: paraSlug(valor).slice(0, 100) }) }))
  }
  const mudarModulo = (i, campo) => (e) => {
    const valor = campo === 'publicacaoId' ? (e.target.value ? Number(e.target.value) : null) : e.target.value
    alterar((atual) => ({ modulos: atual.modulos.map((m, j) => (j === i ? { ...m, [campo]: valor } : m)) }))
  }
  const mover = (i, passo) => alterar((atual) => {
    const modulos = [...atual.modulos]
    ;[modulos[i], modulos[i + passo]] = [modulos[i + passo], modulos[i]]
    return { modulos }
  })
  const remover = (i) => {
    if (!window.confirm(`Remover o Módulo ${i + 1} · ${form.modulos[i].titulo || 'sem título'}? A aula ligada a ele não é apagada.`)) return
    alterar((atual) => ({ modulos: atual.modulos.filter((_, j) => j !== i) }))
  }
  const adicionar = () => alterar((atual) => ({
    modulos: [...atual.modulos, comChave({ titulo: '', descricao: '', duracao: '', cor: cores[atual.modulos.length % cores.length], publicacaoId: null })],
  }))

  async function aoEnviar(evento) {
    evento.preventDefault()
    setSalvando(true)
    setErro(null)
    const texto = (v) => v.trim() || null
    const dados = {
      slug: form.slug, titulo: form.titulo.trim(), stack: texto(form.stack), chamada: texto(form.chamada),
      resumo: texto(form.resumo), sobre: texto(form.sobre), capa: form.capa ?? null,
      modulos: form.modulos.map((m) => ({
        titulo: m.titulo.trim(), descricao: texto(m.descricao), duracao: texto(m.duracao), cor: m.cor, publicacaoId: m.publicacaoId,
      })),
    }
    try {
      if (id) {
        setForm(paraFormulario(await salvarCurso(id, dados)))
        setAviso('Curso salvo.')
      } else {
        const criado = await criarCurso(dados)
        navigate(`/admin/cursos/${criado.id}`, { replace: true, state: { aviso: 'Curso criado.' } })
      }
    } catch (e) {
      setErro(mensagemDeErro(e))
    } finally {
      setSalvando(false)
    }
  }

  const aulaPorId = new Map(aulas.map((a) => [a.id, a]))
  const usadas = new Set(form.modulos.map((m) => m.publicacaoId).filter(Boolean))

  return (
    <main className="container editor">
      <p className="texto-3" style={{ margin: '0 0 8px' }}><Link to="/admin/cursos" style={{ color: 'var(--link)' }}>← Cursos</Link></p>
      <div className="secao-topo">
        <h2 style={{ fontSize: 32, letterSpacing: '-0.02em' }}>{id ? 'Editar curso' : 'Novo curso'}</h2>
        {id && <Link to={`/cursos/${form.slug}`} target="_blank" style={{ color: 'var(--link)', fontSize: 15 }}>Ver no site →</Link>}
      </div>

      <form onSubmit={aoEnviar}>
        <div className="editor-campos">
          <label className="campo" style={{ flex: '3 1 320px' }}>Título
            <input value={form.titulo} onChange={mudar('titulo')} maxLength={200} required />
          </label>
          <label className="campo" style={{ flex: '1 1 220px' }}>Stack
            <input value={form.stack} onChange={mudar('stack')} maxLength={200} placeholder="Java 21 · Spring Boot" />
          </label>
          <label className="campo" style={{ flex: '1 1 100%' }}>Slug (endereço)
            <input className="mono" value={form.slug} maxLength={100} required pattern="[a-z0-9]+(-[a-z0-9]+)*"
              onChange={(e) => { setSlugManual(true); mudar('slug')(e) }} />
            <small className="texto-3">/cursos/{form.slug || '…'}</small>
          </label>
          <label className="campo" style={{ flex: '1 1 100%' }}>Chamada (texto curto do cartão)
            <input value={form.chamada} onChange={mudar('chamada')} maxLength={300} />
          </label>
          <label className="campo" style={{ flex: '1 1 100%' }}>Resumo (topo da página do curso)
            <textarea rows={3} value={form.resumo} onChange={mudar('resumo')} maxLength={1000} />
          </label>
          <CampoCapa valor={form.capa} aoMudar={(capa) => alterar(() => ({ capa }))} />
          <label className="campo" style={{ flex: '1 1 100%' }}>O projeto (Markdown; um bloco de código vira o diagrama ao lado)
            <textarea className="mono" rows={10} value={form.sobre} onChange={mudar('sobre')} />
          </label>
        </div>

        <div className="secao-topo" style={{ marginTop: 40, marginBottom: 8 }}>
          <h3 style={{ margin: 0, fontSize: 22 }}>Módulos</h3>
          <span className="texto-3" style={{ fontSize: 14 }}>
            Um módulo fica <strong>Disponível</strong> quando a aula dele está publicada. Salve o curso antes de abrir uma aula.
          </span>
        </div>

        {form.modulos.map((m, i) => {
          const aula = aulaPorId.get(m.publicacaoId)
          const disponivel = aula?.status === 'PUBLICADO'
          return (
            <div key={m.chave} className="modulo-linha">
              <span className="modulo-num" style={{ background: m.cor }}>{dois(i + 1)}</span>
              <div className="editor-campos" style={{ flex: 1 }}>
                <label className="campo" style={{ flex: '2 1 260px' }}>Título
                  <input value={m.titulo} onChange={mudarModulo(i, 'titulo')} maxLength={200} required />
                </label>
                <label className="campo" style={{ flex: '1 1 140px' }}>Duração
                  <input value={m.duracao} onChange={mudarModulo(i, 'duracao')} maxLength={40} placeholder="cerca de 2 h" />
                </label>
                <label className="campo" style={{ flex: '0 0 64px' }}>Cor
                  <input type="color" value={m.cor} onChange={mudarModulo(i, 'cor')} style={{ padding: 2, height: 42 }} />
                </label>
                <label className="campo" style={{ flex: '1 1 100%' }}>Descrição
                  <input value={m.descricao} onChange={mudarModulo(i, 'descricao')} maxLength={500} />
                </label>
                <label className="campo" style={{ flex: '1 1 320px' }}>Aula
                  <select value={m.publicacaoId ?? ''} onChange={mudarModulo(i, 'publicacaoId')}>
                    <option value="">Sem aula (aparece como “Em breve”)</option>
                    {aulas.map((a) => (
                      <option key={a.id} value={a.id} disabled={usadas.has(a.id) && a.id !== m.publicacaoId}>
                        {a.titulo}{a.status === 'RASCUNHO' ? ' (rascunho)' : ''}
                      </option>
                    ))}
                  </select>
                </label>
                <span className="modulo-acoes">
                  <span className={disponivel ? 'status ok' : 'status'}>{disponivel ? 'Disponível' : 'Em breve'}</span>
                  {aula && <Link to={`/admin/publicacoes/${aula.id}`} style={{ color: 'var(--link)', fontSize: 14 }}>Editar aula →</Link>}
                  {!aula && id && i < form.modulosGravados && (
                    <Link to={`/admin/publicacoes/nova?tipo=AULA&curso=${id}&modulo=${i + 1}`} style={{ color: 'var(--link)', fontSize: 14 }}>Escrever aula →</Link>
                  )}
                </span>
              </div>
              <span className="modulo-ordem">
                <button type="button" className="ferramenta" title="Subir" aria-label={`Subir o Módulo ${i + 1}`} disabled={i === 0} onClick={() => mover(i, -1)}>↑</button>
                <button type="button" className="ferramenta" title="Descer" aria-label={`Descer o Módulo ${i + 1}`} disabled={i === form.modulos.length - 1} onClick={() => mover(i, 1)}>↓</button>
                <button type="button" className="ferramenta" title="Remover" aria-label={`Remover o Módulo ${i + 1}`} onClick={() => remover(i)}>✕</button>
              </span>
            </div>
          )
        })}
        <button type="button" className="botao botao-2" style={{ marginTop: 16 }} onClick={adicionar}>Adicionar módulo</button>

        {erro && <p className="erro">{erro}</p>}
        {aviso && <p className="aviso">{aviso}</p>}

        <div className="botoes" style={{ marginTop: 24 }}>
          <button type="submit" className="botao" disabled={salvando}>{id ? 'Salvar curso' : 'Criar curso'}</button>
        </div>
      </form>
    </main>
  )
}
