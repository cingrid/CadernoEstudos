import { Routes, Route } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import Sobre from './pages/Sobre'
import Curso from './pages/Curso'
import Aula from './pages/Aula'
import Publicacao from './pages/Publicacao'
import ListaDePublicacoes from './pages/Publicacoes'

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
    </Routes>
  )
}
