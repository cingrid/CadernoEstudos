// Blocos interativos escritos como código com nome no Markdown (```quiz e ```checklist).

/**
 * ```quiz
 * A pergunta (pode ocupar mais de uma linha)
 * ( ) opção errada
 * (x) opção certa
 * certo: explicação para quem acertou
 * errado: dica para quem errou
 * ```
 */
export function lerQuiz(texto) {
  const pergunta = []
  const opcoes = []
  let certo = ''
  let errado = ''
  for (const linha of texto.split('\n').map((l) => l.trim()).filter(Boolean)) {
    const opcao = linha.match(/^\(\s*([xX]?)\s*\)\s*(.+)$/)
    if (opcao) opcoes.push({ texto: opcao[2], certa: opcao[1] !== '' })
    else if (/^certo:/i.test(linha)) certo = linha.replace(/^certo:\s*/i, '')
    else if (/^errado:/i.test(linha)) errado = linha.replace(/^errado:\s*/i, '')
    else pergunta.push(linha)
  }
  return { pergunta: pergunta.join(' '), opcoes, certo, errado }
}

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
