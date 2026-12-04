import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { listar } from './apiAdmin'
import { formatarData, nomeDoTipo } from '../api'

const filtros = [['', 'Todas'], ['RASCUNHO', 'Rascunhos'], ['PUBLICADO', 'Publicadas']]

export default function ListaAdmin() {
  const [params] = useSearchParams()
  const status = params.get('status') ?? ''
  const numero = Math.max(1, Number.parseInt(params.get('pagina'), 10) || 1)
  const chave = `${status}-${numero}`
  const [estado, setEstado] = useState({ chave: null })

  useEffect(() => {
    const controle = new AbortController()
    listar({ status, pagina: numero - 1 }, controle.signal)
      .then((dados) => setEstado({ chave, dados }))
      .catch((e) => { if (e.name !== 'AbortError') setEstado({ chave, erro: true }) })
    return () => controle.abort()
  }, [chave, status, numero])

  const atual = estado.chave === chave ? estado : { carregando: true }
  const total = atual.dados?.totalPaginas ?? 0
  const link = (n) => `?${new URLSearchParams({ ...(status && { status }), pagina: n })}`

  return (
    <main className="container secao" style={{ paddingTop: 48 }}>
      <div className="secao-topo">
        <h2>Publicações</h2>
        <div className="botoes">
          <Link to="/admin/publicacoes/nova?importar=1" className="botao botao-2">Importar arquivo</Link>
          <Link to="/admin/publicacoes/nova" className="botao">Nova publicação</Link>
        </div>
      </div>

      <div className="abas">
        {filtros.map(([valor, nome]) => (
          <Link key={nome} to={valor ? `?status=${valor}` : '?'} className={status === valor ? 'aba ativa' : 'aba'}>{nome}</Link>
        ))}
      </div>

      {atual.carregando && <p className="texto-3">Carregando…</p>}
      {atual.erro && <p className="erro">Não foi possível carregar a lista.</p>}
      {atual.dados?.itens.length === 0 && <p className="texto-3">Nada por aqui ainda.</p>}
      {atual.dados?.itens.map((p) => (
        <Link key={p.id} to={`/admin/publicacoes/${p.id}`} className="linha">
          <span style={{ flex: '1 1 320px' }}>
            <strong style={{ display: 'block', fontSize: 16, fontWeight: 600 }}>{p.titulo}</strong>
            <span className="mono texto-3">/{p.slug}</span>
          </span>
          <span className="texto-3" style={{ fontSize: 14, minWidth: 70 }}>{nomeDoTipo[p.tipo]}</span>
          <span className={p.status === 'PUBLICADO' ? 'status ok' : 'status rascunho'}>{p.status === 'PUBLICADO' ? 'Publicada' : 'Rascunho'}</span>
          <span className="texto-3" style={{ fontSize: 14, minWidth: 170 }}>editada em {formatarData(p.atualizadoEm)}</span>
        </Link>
      ))}

      {total > 1 && (
        <nav className="aula-nav">
          {numero > 1 ? <Link to={link(numero - 1)} style={{ color: 'var(--link)' }}>← Anterior</Link> : <span />}
          <span className="texto-3">Página {numero} de {total}</span>
          {numero < total ? <Link to={link(numero + 1)} style={{ color: 'var(--link)' }}>Próxima →</Link> : <span />}
        </nav>
      )}
    </main>
  )
}
