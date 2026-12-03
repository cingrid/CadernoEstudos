import { Link } from 'react-router'
import ListaPublicacoes from './ListaPublicacoes'
import usePaginaDePublicacoes from '../hooks/usePaginaDePublicacoes'

const NA_INICIAL = 5

export default function Publicacoes() {
  const estado = usePaginaDePublicacoes(0, NA_INICIAL)
  const temMais = estado.dados?.totalPaginas > 1

  return (
    <section id="publicacoes" className="container secao" style={{ paddingTop: 0 }}>
      <div className="secao-topo">
        <h2>Publicações</h2>
        {temMais && <Link to="/publicacoes" style={{ color: 'var(--link)', fontSize: 15 }}>Ver todas ({estado.dados.totalItens}) →</Link>}
      </div>
      <ListaPublicacoes estado={estado} />
    </section>
  )
}
