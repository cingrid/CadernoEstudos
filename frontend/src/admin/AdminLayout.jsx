import { Suspense, useEffect, useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router'
import { quemSou, sair } from './apiAdmin'

export default function AdminLayout() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [usuario, setUsuario] = useState(null)
  const [falhou, setFalhou] = useState(false)

  useEffect(() => {
    const controle = new AbortController()
    quemSou(controle.signal)
      .then((dados) => setUsuario(dados.usuario))
      .catch((e) => {
        if (e.name === 'AbortError') return
        if (e.status === 401) navigate('/admin/entrar', { replace: true, state: { volta: pathname } })
        else setFalhou(true)
      })
    return () => controle.abort()
  }, [navigate, pathname])

  async function aoSair() {
    await sair().catch(() => {})
    navigate('/admin/entrar', { replace: true })
  }

  if (falhou) return <main className="container hero"><h1>Painel indisponível</h1><p className="lead">Não foi possível falar com o servidor agora.</p></main>
  if (!usuario) return <main className="container hero"><p className="texto-3">Carregando…</p></main>

  return (
    <>
      <header className="site-header">
        <nav className="container">
          <Link to="/admin" className="marca">Painel</Link>
          <div className="links">
            <Link to="/admin">Publicações</Link>
            <Link to="/admin/cursos">Cursos</Link>
            <Link to="/admin/site">Página inicial</Link>
            <Link to="/">Ver site</Link>
            <span className="texto-3">{usuario}</span>
            <button type="button" className="link-botao" onClick={aoSair}>Sair</button>
          </div>
        </nav>
      </header>
      <Suspense fallback={<main className="container hero"><p className="texto-3">Carregando…</p></main>}>
        <Outlet />
      </Suspense>
    </>
  )
}
