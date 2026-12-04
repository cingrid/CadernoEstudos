import { useEffect } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import { buscarAula } from '../api'
import { titulosDoTexto } from '../blocos'
import { paraSlug } from '../admin/slug'
import Conteudo from '../components/Conteudo'
import useApi from '../hooks/useApi'

const dois = (n) => String(n).padStart(2, '0')

export default function Aula() {
  const { slug, numero } = useParams()
  const { carregando, erro, dados: aula } = useApi(`${slug}/${numero}`, (signal) => buscarAula(slug, numero, signal))
  const { hash } = useLocation()
  const carregou = Boolean(aula)

  // Link direto para uma parte (ex.: /cursos/consumer/1#4-exercicio): rola quando o conteúdo chega.
  useEffect(() => {
    if (carregou && hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
  }, [carregou, hash])

  const voltar = <Link to={`/cursos/${slug}`} style={{ color: 'var(--link)' }}>Voltar ao curso</Link>

  if (carregando) return <main className="container hero"><p className="texto-3">Carregando…</p></main>
  if (erro) {
    return (
      <main className="container hero">
        <h1>{erro === 'nao-encontrado' ? 'Em breve' : 'Algo deu errado'}</h1>
        <p className="lead">{erro === 'nao-encontrado' ? 'Este módulo ainda não foi publicado.' : 'Não foi possível carregar a aula agora.'} {voltar}</p>
      </main>
    )
  }

  const titulos = titulosDoTexto(aula.conteudo)
  const { proximo } = aula

  return (
    <main>
      <div className="aula-topo" style={{ background: aula.cor }}>
        <div className="container">
          <span className="mono" style={{ fontSize: 14 }}>
            Módulo {dois(aula.numero)} de {aula.totalModulos}{aula.duracao && ` · ${aula.duracao}`}
          </span>
          <h1>{aula.titulo}</h1>
          {aula.resumo && <p className="sub">{aula.resumo}</p>}
        </div>
      </div>

      <div className="container aula">
        {titulos.length > 0 && (
          <aside>
            <p className="rotulo" style={{ marginBottom: 12 }}>Nesta aula</p>
            <ol>{titulos.map((t) => <li key={t}><a href={`#${paraSlug(t)}`}>{t}</a></li>)}</ol>
          </aside>
        )}

        <article className="markdown">
          {aula.capa && <img src={aula.capa} alt="" className="capa-grande" style={{ marginTop: 0 }} />}
          <Conteudo exercicios={aula.exercicios}>{aula.conteudo}</Conteudo>

          <nav className="aula-nav">
            <Link to={`/cursos/${aula.cursoSlug}`} style={{ color: 'var(--link)' }}>← Todos os módulos</Link>
            {proximo && (proximo.disponivel
              ? <Link to={`/cursos/${aula.cursoSlug}/${proximo.numero}`} style={{ color: 'var(--link)' }}>Próximo: Módulo {proximo.numero} · {proximo.titulo} →</Link>
              : <span className="texto-3">Próximo: Módulo {proximo.numero} · {proximo.titulo} (em breve)</span>)}
          </nav>
        </article>
      </div>
    </main>
  )
}
