import { useState } from 'react'

// Um cartão por vez: clique para virar, setas para andar.
export default function Flashcards({ cartoes }) {
  const [atual, setAtual] = useState(0)
  const [virado, setVirado] = useState(false)
  const ir = (n) => { setAtual((n + cartoes.length) % cartoes.length); setVirado(false) }
  const c = cartoes[atual]

  return (
    <div className="flashcards">
      <button type="button" className={virado ? 'flashcard virado' : 'flashcard'} onClick={() => setVirado(!virado)}
        aria-label={virado ? 'Mostrar a frente do cartão' : 'Mostrar o verso do cartão'}>
        <span className="texto-3 rotulo-bloco">{virado ? 'Verso' : 'Frente'} · clique para virar</span>
        <span className="flashcard-texto">{virado ? c.verso : c.frente}</span>
      </button>
      <div className="flashcards-nav">
        <button type="button" className="botao botao-2" onClick={() => ir(atual - 1)} disabled={cartoes.length < 2}>← Anterior</button>
        <span className="texto-3">Cartão {atual + 1} de {cartoes.length}</span>
        <button type="button" className="botao botao-2" onClick={() => ir(atual + 1)} disabled={cartoes.length < 2}>Próximo →</button>
      </div>
    </div>
  )
}
