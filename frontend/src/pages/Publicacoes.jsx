import { Link, useSearchParams } from 'react-router'
import ListaPublicacoes from '../components/ListaPublicacoes'
import usePaginaDePublicacoes from '../hooks/usePaginaDePublicacoes'

const POR_PAGINA = 10

export default function Publicacoes() {
  const [params] = useSearchParams()
  const numero = Math.max(1, Number.parseInt(params.get('pagina'), 10) || 1)
  const estado = usePaginaDePublicacoes(numero - 1, POR_PAGINA)
  const total = estado.dados?.totalPaginas ?? 0

  return (
    <main className="container secao" style={{ paddingTop: 72, paddingBottom: 80 }}>
      <div className="secao-topo">
        <h2>Publicações</h2>
        {estado.dados && <span className="texto-3" style={{ fontSize: 15 }}>{estado.dados.totalItens} no total</span>}
      </div>
      <ListaPublicacoes estado={estado} />
      {total > 1 && (
        <nav className="aula-nav">
          {numero > 1 ? <Link to={`?pagina=${numero - 1}`} style={{ color: 'var(--link)' }}>← Anterior</Link> : <span />}
          <span className="texto-3">Página {numero} de {total}</span>
          {numero < total ? <Link to={`?pagina=${numero + 1}`} style={{ color: 'var(--link)' }}>Próxima →</Link> : <span />}
        </nav>
      )}
    </main>
  )
}
