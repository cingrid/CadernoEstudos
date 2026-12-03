import { useState } from 'react'
import { lerQuiz } from '../blocos'

export default function Quiz({ texto }) {
  const { pergunta, opcoes, certo, errado } = lerQuiz(texto)
  const [escolha, setEscolha] = useState(null)
  const acertou = escolha !== null && opcoes[escolha].certa

  return (
    <div className="cartao quiz">
      <p className="texto-3 rotulo-bloco">Pergunta</p>
      <p className="pergunta">{pergunta}</p>
      {opcoes.map((o, i) => (
        <button key={i} type="button" onClick={() => setEscolha(i)} aria-pressed={escolha === i}
          className={'opcao' + (escolha === i ? (o.certa ? ' certa' : ' errada') : '')}>{o.texto}</button>
      ))}
      {escolha !== null && (acertou ? certo : errado) && (
        <p className="texto-2 resposta" role="status">{acertou ? certo : errado}</p>
      )}
    </div>
  )
}
