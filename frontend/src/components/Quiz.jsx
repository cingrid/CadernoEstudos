import { useState } from 'react'

// Uma pergunta por vez; no fim, quantas a pessoa acertou.
export default function Quiz({ perguntas }) {
  const [atual, setAtual] = useState(0)
  const [escolhas, setEscolhas] = useState([])

  if (atual >= perguntas.length) {
    const acertos = escolhas.filter((e, i) => e === perguntas[i].certa).length
    return (
      <div className="cartao quiz">
        <p className="texto-3 rotulo-bloco">Resultado</p>
        <p className="pergunta">Você acertou {acertos} de {perguntas.length}.</p>
        <button type="button" className="botao botao-2" onClick={() => { setAtual(0); setEscolhas([]) }}>Refazer</button>
      </div>
    )
  }

  const p = perguntas[atual]
  const escolha = escolhas[atual]
  const respondeu = escolha !== undefined
  const acertou = escolha === p.certa
  const responder = (i) => { if (!respondeu) setEscolhas((lista) => { const nova = [...lista]; nova[atual] = i; return nova }) }

  return (
    <div className="cartao quiz">
      <p className="texto-3 rotulo-bloco">Pergunta {atual + 1} de {perguntas.length}</p>
      <p className="pergunta">{p.pergunta}</p>
      {p.opcoes.map((o, i) => (
        <button key={i} type="button" onClick={() => responder(i)} aria-pressed={escolha === i} disabled={respondeu && escolha !== i && i !== p.certa}
          className={'opcao' + (respondeu && i === p.certa ? ' certa' : '') + (respondeu && escolha === i && !acertou ? ' errada' : '')}>{o}</button>
      ))}
      {respondeu && (
        <div className="resposta" role="status">
          <p className="texto-2" style={{ margin: 0 }}>
            <strong>{acertou ? 'Certo.' : 'Não foi dessa vez.'}</strong>{' '}
            {!acertou && p.dica}{(acertou || !p.dica) && p.explicacao}
          </p>
          <button type="button" className="botao" style={{ marginTop: 16 }} onClick={() => setAtual(atual + 1)}>
            {atual + 1 < perguntas.length ? 'Próxima pergunta' : 'Ver resultado'}
          </button>
        </div>
      )}
    </div>
  )
}
