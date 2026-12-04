import Quiz from './Quiz'
import Flashcards from './Flashcards'

export default function Exercicios({ dados }) {
  if (!dados) return null
  return (
    <div className="exercicios">
      {dados.quiz?.length > 0 && <Quiz perguntas={dados.quiz} />}
      {dados.flashcards?.length > 0 && (
        <>
          <h3>Flashcards</h3>
          <Flashcards cartoes={dados.flashcards} />
        </>
      )}
    </div>
  )
}
