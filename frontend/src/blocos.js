// Blocos com nome no Markdown: ```checklist vira lista de marcar e ```exercicios marca onde entram
// o quiz e os flashcards da aula (que vêm do JSON de exercícios, não do texto).

/** Um item por linha; aceita também "- [ ] item". */
export const lerChecklist = (texto) =>
  texto.split('\n').map((l) => l.trim().replace(/^[-*]\s*(\[[ xX]?\]\s*)?/, '')).filter(Boolean)

/** Os títulos ## do texto, fora dos blocos de código, para o índice "Nesta aula". */
export function titulosDoTexto(markdown) {
  const titulos = []
  let dentroDeCodigo = false
  for (const linha of markdown.split('\n')) {
    if (linha.trimStart().startsWith('```')) dentroDeCodigo = !dentroDeCodigo
    else if (!dentroDeCodigo && linha.startsWith('## ')) titulos.push(linha.slice(3).trim())
  }
  return titulos
}
