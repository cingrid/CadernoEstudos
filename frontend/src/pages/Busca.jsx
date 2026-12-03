import { Link, useSearchParams } from 'react-router'
import { buscarNoSite, formatarData, nomeDoTipo } from '../api'
import { partesDoTrecho } from '../busca'
import useApi from '../hooks/useApi'

const semBusca = () => Promise.resolve(null)

export default function Busca() {
  const [params, setParams] = useSearchParams()
  const termo = (params.get('q') ?? '').trim()
  const { carregando, erro, dados: resultados } = useApi(termo, termo ? (signal) => buscarNoSite(termo, signal) : semBusca)

  function aoEnviar(evento) {
    evento.preventDefault()
    const novo = new FormData(evento.currentTarget).get('q').trim()
    setParams(novo ? { q: novo } : {})
  }

  return (
    <main className="container secao" style={{ paddingTop: 72 }}>
      <h1 style={{ margin: 0, fontSize: 40, letterSpacing: '-0.03em' }}>Buscar</h1>
      <form role="search" onSubmit={aoEnviar} className="busca-pagina">
        <input key={termo} type="search" name="q" defaultValue={termo} autoFocus maxLength={100}
          placeholder="Um assunto: eventos, OAuth, DLQ…" aria-label="O que você procura?" />
        <button type="submit" className="botao">Buscar</button>
      </form>

      {termo && carregando && <p className="texto-3">Buscando…</p>}
      {erro && <p className="texto-3">Não foi possível buscar agora.</p>}
      {resultados && (
        <p className="texto-3" style={{ margin: '0 0 8px' }}>
          {resultados.length === 0 ? `Nada encontrado para “${termo}”.`
            : `${resultados.length}${resultados.length === 50 ? '+' : ''} ${resultados.length === 1 ? 'resultado' : 'resultados'} para “${termo}”`}
        </p>
      )}

      {resultados?.map((r) => (
        <Link key={r.link} to={r.link} className="linha resultado">
          <span style={{ flex: '1 1 400px' }}>
            <span className="mono texto-3" style={{ fontSize: 13 }}>
              {nomeDoTipo[r.tipo]}{r.contexto && ` · ${r.contexto}`}{r.data && ` · ${formatarData(r.data)}`}
            </span>
            <strong style={{ display: 'block', fontSize: 17, fontWeight: 600, margin: '4px 0' }}>{r.titulo}</strong>
            <span className="texto-2" style={{ fontSize: 15 }}>
              {partesDoTrecho(r.trecho || r.resumo).map((parte, i) => (i % 2 ? <mark key={i}>{parte}</mark> : parte))}
            </span>
          </span>
          {r.capa && <img src={r.capa} alt="" className="miniatura" loading="lazy" />}
        </Link>
      ))}
    </main>
  )
}
