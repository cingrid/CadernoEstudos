import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import Conteudo from '../components/Conteudo'
import { buscarPublicacao, formatarData, nomeDoTipo, NaoEncontrado } from '../api'

export default function Publicacao() {
  const { slug } = useParams()
  const [estado, setEstado] = useState({ slug: null })

  useEffect(() => {
    const controle = new AbortController()
    buscarPublicacao(slug, controle.signal)
      .then((publicacao) => setEstado({ slug, publicacao }))
      .catch((e) => {
        if (e.name === 'AbortError') return
        setEstado({ slug, erro: e instanceof NaoEncontrado ? 'nao-encontrada' : 'falha' })
      })
    return () => controle.abort()
  }, [slug])

  const voltar = <Link to="/publicacoes" style={{ color: 'var(--link)' }}>Voltar às publicações</Link>

  if (estado.slug !== slug) {
    return <main className="container hero"><p className="texto-3">Carregando…</p></main>
  }

  if (estado.erro) {
    return (
      <main className="container hero">
        <h1>{estado.erro === 'nao-encontrada' ? 'Publicação não encontrada' : 'Algo deu errado'}</h1>
        <p className="lead">
          {estado.erro === 'nao-encontrada' ? 'Este endereço não existe ou ainda não foi publicado.' : 'Não foi possível carregar a publicação agora.'}{' '}
          {voltar}
        </p>
      </main>
    )
  }

  const p = estado.publicacao
  return (
    <main className="container publicacao">
      <p className="eyebrow">{nomeDoTipo[p.tipo]} · {formatarData(p.publicadoEm)}</p>
      <h1>{p.titulo}</h1>
      {p.resumo && <p className="lead">{p.resumo}</p>}
      {p.capa && <img src={p.capa} alt="" className="capa-grande" />}
      <article className="markdown">
        <Conteudo exercicios={p.exercicios}>{p.conteudo}</Conteudo>
      </article>
      <nav className="aula-nav">{voltar}</nav>
    </main>
  )
}
