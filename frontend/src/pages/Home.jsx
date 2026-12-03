import { Link } from 'react-router'
import { areas, etapas, projetos, certificacoes } from '../data/site'
import Publicacoes from '../components/Publicacoes'

export default function Home() {
  return (
    <main>
      <section className="container hero">
        <p className="eyebrow">Java · Spring Boot · Microsserviços · Azure · DevOps</p>
        <h1>Caderno de estudos</h1>
        <p className="lead">Onde organizo o que estudo: cursos que eu mesma escrevo a partir de problemas reais, os projetos da pós e a preparação para certificações. Tudo com código aberto no GitHub.</p>
      </section>

      <section className="container" style={{ paddingBottom: 64 }}>
        <div className="grade">
          {areas.map((a) => (
            <Link key={a.nome} to={'/' + a.ancora} className="cartao atalho">
              <span className="cor" style={{ background: a.cor }} />
              <span><strong>{a.nome}</strong><small>{a.info}</small></span>
            </Link>
          ))}
        </div>
      </section>

      <section id="cursos" className="container secao" style={{ paddingTop: 24 }}>
        <h2>Cursos</h2>
        <div className="grade" style={{ '--min': '320px', gap: 20 }}>
          <Link to="/cursos/consumer" className="cartao">
            <div className="curso-topo">
              <span className="mono">13 módulos · 1 disponível</span>
              <h3>Consumer de eventos com Spring Boot e Azure Service Bus</h3>
            </div>
            <p className="desc">Mensageria, OAuth 2.0, DLQ, testes, observabilidade e pipeline, construindo um serviço do zero.</p>
          </Link>
          <div className="vazio">
            <p className="rotulo">Próximo curso</p>
            <p className="texto-2" style={{ margin: '8px 0 0', fontSize: 17 }}>Em breve</p>
          </div>
        </div>
      </section>

      <section id="pos" className="secao secao-cinza">
        <div className="container">
          <div className="secao-topo">
            <h2>Pós-graduação</h2>
            <span className="texto-3" style={{ fontSize: 15 }}>Infnet · conclusão prevista em 2027</span>
          </div>
          <div className="cartao pos-cartao">
            <h3>skoob-api <span className="selo">Em andamento</span></h3>
            <p className="texto-2" style={{ margin: '8px 0 20px', fontSize: 15 }}>API de registro de leituras que evolui para microsserviços, uma etapa por tag no Git.</p>
            <div className="grade" style={{ '--min': '220px', gap: 12 }}>
              {etapas.map((e) => (
                <div key={e.tag} className="cartao etapa">
                  <span className="mono texto-3">{e.tag}</span>
                  <p>{e.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="projetos" className="container secao">
        <h2>Projetos</h2>
        {projetos.map((p) => (
          <Link key={p.nome} to={p.link} className="linha">
            <span className="mono" style={{ fontSize: 16, minWidth: 240 }}>{p.nome}</span>
            <span className="texto-2" style={{ flex: '1 1 300px', fontSize: 15 }}>{p.desc}</span>
            <span className="texto-3" style={{ fontSize: 14 }}>{p.stack}</span>
          </Link>
        ))}
      </section>

      <Publicacoes />

      <section id="certificacoes" className="container secao" style={{ paddingTop: 0, paddingBottom: 72 }}>
        <h2 style={{ marginBottom: 8 }}>Certificações</h2>
        <p className="texto-3" style={{ margin: '0 0 24px' }}>Foco: back-end com Java, arquitetura de serviços e cloud</p>
        <div className="grade" style={{ '--min': '300px' }}>
          {certificacoes.map((c) => (
            <div key={c.nome} className="cartao cert">
              <span className="barra" style={{ background: c.cor }} />
              <div><strong>{c.nome}</strong><span className="mono texto-3">{c.codigo}</span></div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
