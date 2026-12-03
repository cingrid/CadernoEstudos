import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import Sobre from './pages/Sobre'
import Curso from './pages/Curso'
import Aula from './pages/Aula'
import Publicacao from './pages/Publicacao'
import ListaDePublicacoes from './pages/Publicacoes'
import Busca from './pages/Busca'

// O painel só é baixado quando alguém abre /admin: os visitantes não carregam o editor.
const AdminLayout = lazy(() => import('./admin/AdminLayout'))
const Entrar = lazy(() => import('./admin/Entrar'))
const ListaAdmin = lazy(() => import('./admin/ListaAdmin'))
const EditorDaRota = lazy(() => import('./admin/Editor'))
const ListaCursos = lazy(() => import('./admin/ListaCursos'))
const EditorCurso = lazy(() => import('./admin/EditorCurso'))
const EditorDoSite = lazy(() => import('./admin/EditorDoSite'))
const carregando = <main className="container hero"><p className="texto-3">Carregando…</p></main>

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/cursos/:slug" element={<Curso />} />
        <Route path="/cursos/:slug/:numero" element={<Aula />} />
        <Route path="/publicacoes" element={<ListaDePublicacoes />} />
        <Route path="/publicacoes/:slug" element={<Publicacao />} />
        <Route path="/busca" element={<Busca />} />
      </Route>
      <Route path="/admin/entrar" element={<Suspense fallback={carregando}><Entrar /></Suspense>} />
      <Route path="/admin" element={<Suspense fallback={carregando}><AdminLayout /></Suspense>}>
        <Route index element={<ListaAdmin />} />
        <Route path="publicacoes/nova" element={<EditorDaRota />} />
        <Route path="publicacoes/:id" element={<EditorDaRota />} />
        <Route path="cursos" element={<ListaCursos />} />
        <Route path="cursos/novo" element={<EditorCurso />} />
        <Route path="cursos/:id" element={<EditorCurso />} />
        <Route path="site" element={<EditorDoSite />} />
      </Route>
    </Routes>
  )
}
