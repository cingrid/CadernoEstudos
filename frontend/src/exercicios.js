// Formato do JSON de exercícios de uma aula (o mesmo que o back-end valida em Exercicios.java).
export const MODELO_DE_EXERCICIOS = {
  quiz: [
    {
      pergunta: 'Escreva a pergunta aqui?',
      opcoes: ['Opção errada', 'Opção certa', 'Outra opção errada'],
      certa: 1,
      explicacao: 'Aparece depois da resposta (opcional).',
      dica: 'Aparece quando a resposta está errada (opcional).',
    },
  ],
  flashcards: [{ frente: 'Termo ou pergunta', verso: 'Definição ou resposta' }],
}

const texto = (v, max) => typeof v === 'string' && v.trim() !== '' && v.length <= max

/** Lê o texto do campo. Devolve { dados } quando está certo, ou { erros } com o que corrigir. */
export function lerExercicios(textoDoCampo) {
  if (!textoDoCampo.trim()) return { dados: null }
  let json
  try {
    json = JSON.parse(textoDoCampo)
  } catch (e) {
    return { erros: [`O JSON tem um erro de sintaxe: ${e.message}`] }
  }
  const erros = []
  if (typeof json !== 'object' || json === null || Array.isArray(json)) return { erros: ['O JSON precisa ser um objeto: { "quiz": [...], "flashcards": [...] }'] }
  const quiz = json.quiz ?? []
  const flashcards = json.flashcards ?? []
  if (!Array.isArray(quiz)) erros.push('"quiz" precisa ser uma lista.')
  if (!Array.isArray(flashcards)) erros.push('"flashcards" precisa ser uma lista.')
  if (erros.length) return { erros }
  if (quiz.length > 100) erros.push('No máximo 100 perguntas.')
  if (flashcards.length > 300) erros.push('No máximo 300 flashcards.')
  quiz.forEach((p, i) => {
    const n = `Pergunta ${i + 1}`
    if (!texto(p?.pergunta, 1000)) erros.push(`${n}: "pergunta" é obrigatória (até 1000 letras).`)
    if (!Array.isArray(p?.opcoes) || p.opcoes.length < 2 || p.opcoes.length > 8) erros.push(`${n}: "opcoes" precisa ter de 2 a 8 opções.`)
    else if (!p.opcoes.every((o) => texto(o, 500))) erros.push(`${n}: toda opção precisa ter texto (até 500 letras).`)
    if (!Number.isInteger(p?.certa) || p.certa < 0 || (Array.isArray(p?.opcoes) && p.certa >= p.opcoes.length)) erros.push(`${n}: "certa" é a posição da opção correta, começando em 0.`)
    for (const campo of ['explicacao', 'dica']) if (p?.[campo] != null && typeof p[campo] !== 'string') erros.push(`${n}: "${campo}" precisa ser texto.`)
  })
  flashcards.forEach((f, i) => {
    if (!texto(f?.frente, 500) || !texto(f?.verso, 2000)) erros.push(`Flashcard ${i + 1}: "frente" e "verso" são obrigatórios.`)
  })
  return erros.length ? { erros } : { dados: { quiz, flashcards } }
}
