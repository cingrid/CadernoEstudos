import { Routes, Route } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import Sobre from './pages/Sobre'
import Curso from './pages/Curso'
import Aula from './pages/Aula'
import Publicacao from './pages/Publicacao'
import ListaDePublicacoes from './pages/Publicacoes'
import AdminLayout from './admin/AdminLayout'
import Entrar from './admin/Entrar'
import ListaAdmin from './admin/ListaAdmin'
import { EditorDaRota } from './admin/Editor'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/cursos/consumer" element={<Curso />} />
        <Route path="/cursos/consumer/:numero" element={<Aula />} />
        <Route path="/publicacoes" element={<ListaDePublicacoes />} />
        <Route path="/publicacoes/:slug" element={<Publicacao />} />
      </Route>
      <Route path="/admin/entrar" element={<Entrar />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<ListaAdmin />} />
        <Route path="publicacoes/nova" element={<EditorDaRota />} />
        <Route path="publicacoes/:id" element={<EditorDaRota />} />
      </Route>
    </Routes>
  )
}
