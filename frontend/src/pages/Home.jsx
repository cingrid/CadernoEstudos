import { Link } from 'react-router'
import { areas } from '../data/site'
import { buscarConteudoDoSite, listarCursos } from '../api'
import useApi from '../hooks/useApi'
import Publicacoes from '../components/Publicacoes'
import CursosDaHome from '../components/CursosDaHome'

const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`
const unicos = (lista) => [...new Set(lista.filter(Boolean))]

// O texto de cada atalho do topo, calculado com os dados (ex.: "1 curso", "2 em estudo").
function infoDasAreas(cursos, site) {
  if (!cursos || !site) return {}
  const emEstudo = site.certificacoes.filter((c) => !c.concluida).length
  const concluidas = site.certificacoes.length - emEstudo
  return {
    Cursos: plural(cursos.length, 'curso', 'cursos'),
    'Pós-graduação': unicos(site.pos.map((p) => p.instituicao)).join(' · ') || plural(site.pos.length, 'projeto', 'projetos'),
    Projetos: plural(site.projetos.length, 'projeto', 'projetos'),
    Certificações: [emEstudo && `${emEstudo} em estudo`, concluidas && plural(concluidas, 'concluída', 'concluídas')].filter(Boolean).join(' · ') || 'nenhuma ainda',
  }
}

// Link do próprio site (/cursos/consumer) abre na mesma aba; link externo, em outra.
function LinkDoProjeto({ link, children, ...props }) {
  if (link?.startsWith('http')) return <a href={link} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
  return <Link to={link || '/#projetos'} {...props}>{children}</Link>
}

export default function Home() {
  const { dados: cursos } = useApi('cursos', listarCursos)
  const { dados: site } = useApi('site', buscarConteudoDoSite)
  const info = infoDasAreas(cursos, site)
  const pos = site?.pos ?? []
  const primeiraPos = pos[0]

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
              <span><strong>{a.nome}</strong><small>{info[a.nome] ?? '…'}</small></span>
            </Link>
          ))}
        </div>
      </section>

      <section id="cursos" className="container secao" style={{ paddingTop: 24 }}>
        <h2>Cursos</h2>
        <div className="grade" style={{ '--min': '320px', gap: 20 }}>
          <CursosDaHome cursos={cursos} />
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
            {primeiraPos && (primeiraPos.instituicao || primeiraPos.previsao) && (
              <span className="texto-3" style={{ fontSize: 15 }}>{[primeiraPos.instituicao, primeiraPos.previsao].filter(Boolean).join(' · ')}</span>
            )}
          </div>
          {pos.map((p, i) => (
            <div key={i} className="cartao pos-cartao" style={i > 0 ? { marginTop: 20 } : undefined}>
              <h3>{p.titulo} {p.situacao && <span className="selo">{p.situacao}</span>}</h3>
              {i > 0 && (p.instituicao || p.previsao) && (
                <p className="texto-3" style={{ margin: '6px 0 0', fontSize: 14 }}>{[p.instituicao, p.previsao].filter(Boolean).join(' · ')}</p>
              )}
              {p.descricao && <p className="texto-2" style={{ margin: '8px 0 20px', fontSize: 15 }}>{p.descricao}</p>}
              {p.etapas.length > 0 && (
                <div className="grade" style={{ '--min': '220px', gap: 12 }}>
                  {p.etapas.map((e) => (
                    <div key={e.tag} className="cartao etapa">
                      <span className="mono texto-3">{e.tag}</span>
                      {e.descricao && <p>{e.descricao}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section id="projetos" className="container secao">
        <h2>Projetos</h2>
        {site?.projetos.map((p, i) => (
          <LinkDoProjeto key={i} link={p.link} className="linha">
            <span className="mono" style={{ fontSize: 16, minWidth: 240 }}>{p.nome}</span>
            <span className="texto-2" style={{ flex: '1 1 300px', fontSize: 15 }}>{p.descricao}</span>
            <span className="texto-3" style={{ fontSize: 14 }}>{p.stack}</span>
          </LinkDoProjeto>
        ))}
      </section>

      <Publicacoes />

      <section id="certificacoes" className="container secao" style={{ paddingTop: 0, paddingBottom: 72 }}>
        <h2 style={{ marginBottom: 8 }}>Certificações</h2>
        <p className="texto-3" style={{ margin: '0 0 24px' }}>Foco: back-end com Java, arquitetura de serviços e cloud</p>
        <div className="grade" style={{ '--min': '300px' }}>
          {site?.certificacoes.map((c, i) => (
            <div key={i} className="cartao cert">
              <span className="barra" style={{ background: c.cor }} />
              <div><strong>{c.nome}</strong><span className="mono texto-3">{c.codigo}</span></div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
