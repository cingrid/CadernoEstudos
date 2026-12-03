import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { listarCursos } from './apiAdmin'

export default function ListaCursos() {
  const [estado, setEstado] = useState({ carregando: true })

  useEffect(() => {
    const controle = new AbortController()
    listarCursos(controle.signal)
      .then((cursos) => setEstado({ cursos }))
      .catch((e) => { if (e.name !== 'AbortError') setEstado({ erro: true }) })
    return () => controle.abort()
  }, [])

  return (
    <main className="container secao" style={{ paddingTop: 48 }}>
      <div className="secao-topo">
        <h2>Cursos</h2>
        <Link to="/admin/cursos/novo" className="botao">Novo curso</Link>
      </div>
      {estado.carregando && <p className="texto-3">Carregando…</p>}
      {estado.erro && <p className="erro">Não foi possível carregar os cursos.</p>}
      {estado.cursos?.length === 0 && <p className="texto-3">Nenhum curso ainda.</p>}
      {estado.cursos?.map((c) => (
        <Link key={c.id} to={`/admin/cursos/${c.id}`} className="linha">
          <span style={{ flex: '1 1 320px' }}>
            <strong style={{ display: 'block', fontSize: 16, fontWeight: 600 }}>{c.titulo}</strong>
            <span className="mono texto-3">/cursos/{c.slug}</span>
          </span>
          <span className="texto-3" style={{ fontSize: 14 }}>{c.modulosDisponiveis} de {c.totalModulos} módulos disponíveis</span>
        </Link>
      ))}
    </main>
  )
}
