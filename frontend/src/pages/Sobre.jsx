const trajetoria = [
  { quando: 'Agora', titulo: 'Pós-graduação · Infnet', desc: 'Projeto skoob-api, em microsserviços com Spring Boot. Conclusão prevista em 2027.' },
  { quando: 'Hoje', titulo: 'Pluxee Brasil', desc: 'Sistemas em Java: JSF, Struts, MyBatis e Oracle SQL, e serviços novos em Spring Boot.' },
  { quando: 'Graduação', titulo: 'Análise e Desenvolvimento de Sistemas · PUCPR', desc: 'Recebi o Prêmio Honra Acadêmica em reconhecimento ao meu desempenho de destaque ao longo da graduação.' },
  { quando: 'Bootcamps', titulo: 'Atlântico Avanti e SoulCode', desc: 'Na SoulCode, fui uma das poucas pessoas selecionadas para o projeto final com a Eletromidia.' },
  { quando: '2019', titulo: 'Relações Internacionais · FMU', desc: 'A primeira formação, que trago junto para a tecnologia.' },
]

const ferramentas = ['Java 21', 'Spring Boot', 'Microsserviços', 'JUnit 5', 'Mockito', 'Docker', 'Azure Service Bus', 'Azure DevOps', 'Oracle SQL', 'JSF / PrimeFaces', 'MyBatis', 'Git']

export default function Sobre() {
  return (
    <main>
      <section className="container sobre-topo">
        <div className="foto">
          <img src="/ingrid.png" alt="Ilustração em preto e branco da Ingrid, de óculos e cabelo escuro na altura dos ombros" />
        </div>
        <div style={{ flex: '1 1 480px' }}>
          <p className="eyebrow" style={{ marginBottom: 12 }}>São Paulo · Java e Spring Boot</p>
          <h1>Oi, eu sou a Ingrid.</h1>
          <p className="lead" style={{ fontSize: 19, lineHeight: 1.6, maxWidth: 620, marginTop: 20 }}>Trabalho com desenvolvimento de sistemas na Pluxee Brasil, entre aplicações legadas em Java e serviços novos em Spring Boot. Este site é onde organizo o que estudo e mostro o que construo.</p>
          <div className="botoes" style={{ marginTop: 28 }}>
            <a className="botao" target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/ingridmunhoz/">LinkedIn</a>
            <a className="botao botao-2" target="_blank" rel="noopener noreferrer" href="https://github.com/cingrid">GitHub</a>
          </div>
        </div>
      </section>

      <section className="container sobre-corpo">
        <div style={{ flex: '1 1 520px' }}>
          <h2>Trajetória</h2>
          {trajetoria.map((t) => (
            <div key={t.titulo} className="passo">
              <span className="quando mono texto-3">{t.quando}</span>
              <div>
                <strong>{t.titulo}</strong>
                {t.desc && <p>{t.desc}</p>}
              </div>
            </div>
          ))}
        </div>
        <div style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: 36 }}>
          <div>
            <h2 style={{ marginBottom: 16 }}>Ferramentas</h2>
            <div className="chips">{ferramentas.map((f) => <span key={f} className="chip">{f}</span>)}</div>
          </div>
          <div>
            <h2 style={{ marginBottom: 16 }}>Idiomas</h2>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.8 }}>Português · nativo<br />Inglês · C2 (EF SET 89/100)</p>
          </div>
        </div>
      </section>
    </main>
  )
}
