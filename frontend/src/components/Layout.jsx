import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router'

export default function Layout() {
  const { hash, pathname } = useLocation()
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" })
    else window.scrollTo(0, 0)
  }, [hash, pathname])

  return (
    <>
      <header className="site-header">
        <nav className="container">
          <Link to="/" className="marca">Ingrid Munhoz</Link>
          <div className="links">
            <Link to="/#cursos">Cursos</Link>
            <Link to="/#pos">Pós</Link>
            <Link to="/#projetos">Projetos</Link>
            <Link to="/publicacoes">Publicações</Link>
            <Link to="/#certificacoes">Certificações</Link>
            <Link to="/sobre">Sobre</Link>
          </div>
        </nav>
      </header>
      <Outlet />
      <footer className="site-footer">
        <div className="container">
          <span>Ingrid Munhoz · São Paulo</span>
          <span className="links">
            <a target="_blank" rel="noopener noreferrer" href="https://github.com/cingrid">GitHub</a>
            <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/ingridmunhoz/">LinkedIn</a>
          </span>
        </div>
      </footer>
    </>
  )
}
