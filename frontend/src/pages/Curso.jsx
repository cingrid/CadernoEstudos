import { Link, useParams } from 'react-router'
import Markdown from 'react-markdown'
import { buscarCurso } from '../api'
import { formatos } from '../data/cursos'
import useApi from '../hooks/useApi'

const dois = (n) => String(n).padStart(2, '0')

export default function Curso() {
  const { slug } = useParams()
  const { carregando, erro, dados: curso } = useApi(slug, (signal) => buscarCurso(slug, signal))

  if (carregando) return <main className="container hero"><p className="texto-3">Carregando…</p></main>
  if (erro) {
    return (
      <main className="container hero">
        <h1>{erro === 'nao-encontrado' ? 'Curso não encontrado' : 'Algo deu errado'}</h1>
        <p className="lead">{erro === 'nao-encontrado' ? 'Este endereço não existe.' : 'Não foi possível carregar o curso agora.'}{' '}
          <Link to="/" style={{ color: 'var(--link)' }}>Voltar ao início</Link></p>
      </main>
    )
  }

  const primeiro = curso.modulos.find((m) => m.disponivel)

  return (
    <main>
      <section className="container hero" style={{ paddingBottom: 64 }}>
        {curso.stack && <p className="eyebrow">{curso.stack}</p>}
        <h1 style={{ maxWidth: 820 }}>{curso.titulo}</h1>
        {curso.resumo && <p className="lead" style={{ maxWidth: 720 }}>{curso.resumo}</p>}
        {curso.capa && <img src={curso.capa} alt="" className="capa-grande" />}
        <div className="botoes">
          {primeiro && <Link to={`/cursos/${curso.slug}/${primeiro.numero}`} className="botao">Começar pelo Módulo {primeiro.numero}</Link>}
          <Link to="#modulos" className="botao botao-2">Ver todos os módulos</Link>
        </div>
      </section>

      <section id="modulos" className="container" style={{ paddingBottom: 72 }}>
        <div className="secao-topo" style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: 32, letterSpacing: '-0.02em' }}>Módulos</h2>
          <span className="texto-3" style={{ fontSize: 15 }}>Novos módulos são publicados aqui conforme ficam prontos.</span>
        </div>
        <div className="grade" style={{ '--min': '250px', gap: 20 }}>
          {curso.modulos.map((m) => (
            <Link key={m.numero} to={m.disponivel ? `/cursos/${curso.slug}/${m.numero}` : '#modulos'} className="cartao modulo">
              <div className={m.capa ? 'modulo-topo com-capa' : 'modulo-topo'} style={{ background: m.capa ? `${m.cor} url("${encodeURI(m.capa)}") center / cover` : m.cor }}>
                <span className="modulo-num">{dois(m.numero)}</span>
                <span className={m.disponivel ? 'status ok' : 'status'}>{m.disponivel ? 'Disponível' : 'Em breve'}</span>
              </div>
              <div style={{ padding: '16px 20px 20px' }}>
                <h3>{m.titulo}</h3>
                {m.descricao && <p>{m.descricao}</p>}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="secao secao-cinza" style={{ paddingBlock: 72 }}>
        <div className="container">
          <h2 style={{ marginBottom: 12 }}>Como cada aula funciona</h2>
          <p className="texto-2" style={{ margin: '0 0 32px', fontSize: 17, maxWidth: 640 }}>Seis partes, sempre na mesma ordem: ouvir, ver, ler, testar o entendimento, construir e conferir.</p>
          <div className="grade" style={{ '--min': '160px' }}>
            {formatos.map((f, i) => (
              <div key={f.nome} className="cartao formato">
                <span className="mono texto-3">{dois(i + 1)}</span>
                <h3>{f.nome}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {curso.sobre && (
        <section className="container curso-sobre" style={{ paddingBlock: 72 }}>
          <h2>O projeto</h2>
          <Markdown components={{ pre: ({ children }) => <pre className="codigo">{children}</pre> }}>{curso.sobre}</Markdown>
        </section>
      )}
    </main>
  )
}
