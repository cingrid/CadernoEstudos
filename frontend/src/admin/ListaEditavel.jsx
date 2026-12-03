import { useState } from 'react'

import { comChave, semChave } from './chave'

/**
 * Uma lista que se edita inteira e se salva de uma vez: adicionar, remover, subir, descer.
 * campos(item, mudar) desenha os campos de um item; mudar(campo, valor) altera esse item.
 */
export default function ListaEditavel({ titulo, nomeDoItem, itens, aoMudar, novo, campos, salvar, limparParaSalvar = (x) => x }) {
  const [estado, setEstado] = useState({})

  const alterar = (lista) => { aoMudar(lista); setEstado({}) }
  const mudarItem = (i) => (campo, valor) => alterar(itens.map((item, j) => (j === i ? { ...item, [campo]: valor } : item)))
  const mover = (i, passo) => {
    const lista = [...itens]
    ;[lista[i], lista[i + passo]] = [lista[i + passo], lista[i]]
    alterar(lista)
  }
  const remover = (i) => {
    if (window.confirm(`Remover ${nomeDoItem} “${itens[i].titulo || itens[i].nome || 'sem nome'}”? Só some do site depois de salvar.`)) {
      alterar(itens.filter((_, j) => j !== i))
    }
  }

  async function aoEnviar(evento) {
    evento.preventDefault()
    setEstado({ salvando: true })
    try {
      await salvar(itens.map((item) => limparParaSalvar(semChave(item))))
      setEstado({ aviso: 'Salvo. Já está no site.' })
    } catch (e) {
      setEstado({ erro: e.status === 401 ? 'Sua sessão expirou. Entre de novo em outra aba e salve outra vez.'
        : e.status === 400 ? 'Confira os campos: os nomes são obrigatórios, a cor é #rrggbb e o link começa com / ou https://.'
          : 'Não foi possível salvar agora.' })
    }
  }

  return (
    <form onSubmit={aoEnviar} className="lista-editavel">
      <div className="secao-topo" style={{ marginBottom: 8 }}>
        <h3 style={{ margin: 0, fontSize: 22 }}>{titulo}</h3>
        <span className="texto-3" style={{ fontSize: 14 }}>{itens.length} {itens.length === 1 ? 'item' : 'itens'}</span>
      </div>
      {itens.length === 0 && <p className="texto-3">Nenhum item. O site esconde o que estiver vazio.</p>}
      {itens.map((item, i) => (
        <div key={item.chave} className="item-editavel">
          <div className="editor-campos" style={{ flex: 1 }}>{campos(item, mudarItem(i))}</div>
          <span className="modulo-ordem" style={{ marginTop: 22 }}>
            <button type="button" className="ferramenta" title="Subir" aria-label={`Subir ${nomeDoItem} ${i + 1}`} disabled={i === 0} onClick={() => mover(i, -1)}>↑</button>
            <button type="button" className="ferramenta" title="Descer" aria-label={`Descer ${nomeDoItem} ${i + 1}`} disabled={i === itens.length - 1} onClick={() => mover(i, 1)}>↓</button>
            <button type="button" className="ferramenta" title="Remover" aria-label={`Remover ${nomeDoItem} ${i + 1}`} onClick={() => remover(i)}>✕</button>
          </span>
        </div>
      ))}
      <div className="botoes" style={{ marginTop: 16 }}>
        <button type="button" className="botao botao-2" onClick={() => alterar([...itens, comChave(novo(itens.length))])}>Adicionar {nomeDoItem}</button>
        <button type="submit" className="botao" disabled={estado.salvando}>Salvar {titulo.toLowerCase()}</button>
      </div>
      {estado.erro && <p className="erro">{estado.erro}</p>}
      {estado.aviso && <p className="aviso">{estado.aviso}</p>}
    </form>
  )
}
