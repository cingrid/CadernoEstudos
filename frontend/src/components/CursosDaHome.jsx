import { Link } from 'react-router'
import { listarCursos } from '../api'
import useApi from '../hooks/useApi'

// Os cursos vêm da API; sem capa, o cartão usa o topo azul do desenho original.
export default function CursosDaHome() {
  const { dados: cursos } = useApi('cursos', listarCursos)

  return (cursos ?? []).map((c) => (
    <Link key={c.slug} to={`/cursos/${c.slug}`} className="cartao">
      {c.capa && <img src={c.capa} alt="" className="curso-capa" loading="lazy" />}
      <div className="curso-topo" style={c.capa ? { borderRadius: 0 } : undefined}>
        <span className="mono">{c.totalModulos} módulos · {c.modulosDisponiveis} {c.modulosDisponiveis === 1 ? 'disponível' : 'disponíveis'}</span>
        <h3>{c.titulo}</h3>
      </div>
      {c.chamada && <p className="desc">{c.chamada}</p>}
    </Link>
  ))
}
