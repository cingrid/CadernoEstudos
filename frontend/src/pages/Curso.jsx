import { Link } from 'react-router'
import { consumer as curso, formatos } from '../data/cursos'

const dois = (n) => String(n).padStart(2, '0')

export default function Curso() {
  return (
    <main>
      <section className="container hero" style={{ paddingBottom: 64 }}>
        <p className="eyebrow">{curso.stack}</p>
        <h1 style={{ maxWidth: 820 }}>{curso.titulo}</h1>
        <p className="lead" style={{ maxWidth: 720 }}>{curso.resumo}</p>
        <div className="botoes">
          <Link to={`/cursos/${curso.slug}/1`} className="botao">Começar pelo Módulo 1</Link>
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
              <div className="modulo-topo" style={{ background: m.cor }}>
                <span className="modulo-num">{dois(m.numero)}</span>
                <span className={m.disponivel ? 'status ok' : 'status'}>{m.disponivel ? 'Disponível' : 'Em breve'}</span>
              </div>
              <div style={{ padding: '16px 20px 20px' }}>
                <h3>{m.titulo}</h3>
                <p>{m.desc}</p>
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

      <section className="container" style={{ paddingBlock: 72, display: 'flex', flexWrap: 'wrap', gap: 48 }}>
        <div style={{ flex: '1 1 420px' }}>
          <h2 style={{ margin: 0, fontSize: 32, letterSpacing: '-0.02em' }}>O projeto</h2>
          <p className="texto-2" style={{ margin: '16px 0 0', fontSize: 17, lineHeight: 1.6 }}>Um sistema de cadastro publica o evento “cliente atualizou endereço” num tópico. O consumer lê a mensagem, valida e atualiza o cliente no CRM. O que não dá para processar vai para a Dead Letter Queue, com o motivo registrado.</p>
        </div>
        <pre className="codigo" style={{ flex: '1 1 420px' }}>{`cadastro ──► tópico ──► subscription
                            │
                            ▼
                  address-sync-consumer
                     │            │
                     ▼            ▼
                CRM (PATCH)   Dead Letter Queue`}</pre>
      </section>
    </main>
  )
}
