import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { consumer as curso } from '../data/cursos'

const partes = [['audio', '1. Áudio'], ['video', '2. Vídeo'], ['texto', '3. Texto'], ['exercicio', '4. Exercício'], ['pratica', '5. Prática'], ['checkpoint', '6. Checkpoint']]
const opcoes = [
  { texto: 'Uma fila, com os dois sistemas lendo dela', certa: false },
  { texto: 'Um tópico com uma subscription para cada sistema', certa: true },
  { texto: 'O cadastro chama os dois sistemas por REST', certa: false },
]

export default function Aula() {
  const { numero } = useParams()
  const [escolha, setEscolha] = useState(null)
  const modulo = curso.modulos.find((m) => m.numero === Number(numero))

  if (!modulo?.disponivel) {
    return (
      <main className="container hero">
        <h1>Em breve</h1>
        <p className="lead">Este módulo ainda não foi publicado. <Link to={`/cursos/${curso.slug}`} style={{ color: 'var(--link)' }}>Voltar ao curso</Link></p>
      </main>
    )
  }

  return (
    <main>
      <div className="aula-topo" style={{ background: modulo.cor }}>
        <div className="container">
          <span className="mono" style={{ fontSize: 14 }}>Módulo {String(modulo.numero).padStart(2, '0')} de {curso.modulos.length} · cerca de 2 h</span>
          <h1>{modulo.titulo}</h1>
          <p className="sub">Por que existe um consumer entre quem publica o evento e o CRM, e como tópico, subscription e fila se encaixam.</p>
        </div>
      </div>

      <div className="container aula">
        <aside>
          <p className="rotulo" style={{ marginBottom: 12 }}>Nesta aula</p>
          <ol>{partes.map(([id, nome]) => <li key={id}><Link to={`#${id}`}>{nome}</Link></li>)}</ol>
        </aside>

        <article>
          <h2 id="audio">1. Áudio</h2>
          <div className="player">
            <button type="button" className="play" aria-label="Tocar áudio">▶</button>
            <strong style={{ flex: 1, fontSize: 16 }}>Por que não chamar o CRM direto?</strong>
            <span className="mono texto-3">em produção</span>
          </div>

          <h2 id="video">2. Vídeo</h2>
          <div className="video">Um evento do publisher até as subscriptions · em produção</div>

          <h2 id="texto">3. Texto</h2>
          <p>Quando o sistema de cadastro chama o CRM direto, os dois ficam presos um ao outro: se o CRM cai ou fica lento, o cadastro também sofre. Com mensageria, o cadastro publica o evento e segue a vida. Quem consome lê no próprio ritmo.</p>
          <h3>Fila x tópico</h3>
          <p>Numa <strong>fila</strong>, cada mensagem é entregue a um único consumidor. Num <strong>tópico</strong>, cada <strong>subscription</strong> recebe a sua própria cópia, então vários sistemas podem reagir ao mesmo evento sem um saber do outro.</p>
          <div className="nota"><strong>Entrega pelo menos uma vez:</strong> a mesma mensagem pode chegar mais de uma vez. O consumer precisa estar preparado para isso (é o assunto do Módulo 11).</div>
          <p style={{ fontSize: 15 }}>Documentação: <a target="_blank" rel="noopener noreferrer" href="https://learn.microsoft.com/azure/service-bus-messaging/" style={{ color: 'var(--link)' }}>Azure Service Bus – Microsoft Learn</a></p>

          <h2 id="exercicio">4. Exercício</h2>
          <div className="cartao" style={{ padding: '20px 24px' }}>
            <p className="texto-3" style={{ margin: 0, fontSize: 13 }}>Pergunta 1 de 8</p>
            <p style={{ margin: '0 0 8px', fontWeight: 600 }}>Dois sistemas precisam reagir ao mesmo evento “cliente atualizou endereço”. O que usar?</p>
            {opcoes.map((o, i) => (
              <button key={o.texto} type="button" onClick={() => setEscolha(i)}
                className={'opcao' + (escolha === i ? (o.certa ? ' certa' : ' errada') : '')}>{o.texto}</button>
            ))}
            {escolha !== null && (
              <p className="texto-2" style={{ margin: '16px 0 0', fontSize: 15 }}>
                {opcoes[escolha].certa ? 'Isso. Cada subscription recebe a sua cópia do evento.' : 'Ainda não. Numa fila, cada mensagem vai para um consumidor só.'}
              </p>
            )}
          </div>

          <h2 id="pratica">5. Prática</h2>
          <p>Você vai fazer os passos a seguir porque o repositório é onde o curso inteiro vai morar, e o diagrama no README é a primeira coisa que alguém vê.</p>
          <pre className="codigo" style={{ padding: '16px 20px', lineHeight: 1.7 }}>{`mkdir address-sync-consumer
cd address-sync-consumer
git init
touch README.md`}</pre>

          <h2 id="checkpoint">6. Checkpoint</h2>
          {['Explico o fluxo em 2 minutos, sem consultar nada', 'Diagrama da arquitetura no README', 'Primeiro commit no GitHub'].map((t) => (
            <label key={t} className="check"><input type="checkbox" /> {t}</label>
          ))}

          <nav className="aula-nav">
            <Link to={`/cursos/${curso.slug}`} style={{ color: 'var(--link)' }}>← Todos os módulos</Link>
            <span className="texto-3">Próximo: Módulo 2 · Setup do projeto (em breve)</span>
          </nav>
        </article>
      </div>
    </main>
  )
}
