import { Link } from 'react-router'
import { formatarData, nomeDoTipo } from '../api'

export default function ListaPublicacoes({ estado }) {
  if (estado.carregando) return <p className="texto-3">Carregando…</p>
  if (estado.erro) return <p className="texto-3">Não foi possível carregar as publicações agora.</p>
  if (estado.dados.itens.length === 0) return <p className="texto-3">Nenhuma publicação aqui.</p>

  return estado.dados.itens.map((p) => (
    <Link key={p.slug} to={`/publicacoes/${p.slug}`} className="linha">
      <span className="mono texto-3" style={{ minWidth: 120 }}>{nomeDoTipo[p.tipo]} · {formatarData(p.publicadoEm)}</span>
      <span style={{ flex: '1 1 300px' }}>
        <strong style={{ display: 'block', fontSize: 16, fontWeight: 600 }}>{p.titulo}</strong>
        {p.resumo && <span className="texto-2" style={{ fontSize: 15 }}>{p.resumo}</span>}
      </span>
      {p.capa && <img src={p.capa} alt="" className="miniatura" loading="lazy" />}
    </Link>
  ))
}
