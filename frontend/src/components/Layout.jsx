import { Link, Outlet } from 'react-router'

export default function Layout() {
  return (
    <>
      <header className="site-header">
        <nav className="container">
          <Link to="/" className="marca">Ingrid Munhoz</Link>
          <div className="links">
            <a href="/#cursos">Cursos</a>
            <a href="/#pos">Pós</a>
            <a href="/#projetos">Projetos</a>
            <a href="/#certificacoes">Certificações</a>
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
