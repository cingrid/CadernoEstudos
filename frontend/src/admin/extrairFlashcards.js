// Na importação, as tabelas de 2 colunas que ficam numa seção com "Flashcard" no título
// (ex.: "## 4.2 Flashcards" com Termo | Definição) viram os flashcards da aula.
// As tabelas convertidas saem do texto e, no lugar da primeira, entra o marcador ```exercicios.

const TITULO = /^#{1,6}\s+.*flash\s*-?\s*cards?/i
const OUTRO_TITULO = /^#{1,6}\s/
const LINHA_DE_TABELA = /^\s*\|/
const SEPARADOR = /^\s*\|?\s*:?-{3,}/

// Divide "| a | b |" nas células, respeitando o \| escapado.
const celulas = (linha) => linha.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/)

// Tira a marcação do Markdown: o cartão mostra texto puro.
const limpar = (texto) => texto
  .replace(/\\\|/g, '|')
  .replace(/<br\s*\/?>/gi, ' ')
  .replace(/(\*\*|__|`)/g, '')
  .replace(/\\([\\`*_{}[\]()#+\-.!])/g, '$1')
  .trim()

/** Devolve { conteudo, flashcards }. Sem seção de flashcards, devolve o texto como veio. */
export function extrairFlashcards(markdown) {
  const linhas = markdown.split('\n')
  const cartoes = new Map() // a mesma frente duas vezes: fica a última (o gabarito vem depois)
  const remover = []
  let dentro = false

  for (let i = 0; i < linhas.length; i++) {
    if (OUTRO_TITULO.test(linhas[i])) { dentro = TITULO.test(linhas[i]); continue }
    if (!dentro || !LINHA_DE_TABELA.test(linhas[i])) continue
    let fim = i
    while (fim + 1 < linhas.length && LINHA_DE_TABELA.test(linhas[fim + 1])) fim++
    const tabela = linhas.slice(i, fim + 1)
    if (tabela.length >= 2 && SEPARADOR.test(tabela[1]) && celulas(tabela[0]).length === 2) {
      for (const linha of tabela.slice(2)) {
        const [frente, verso] = celulas(linha).map(limpar)
        if (frente && verso) cartoes.set(frente.toLowerCase(), { frente: frente.slice(0, 500), verso: verso.slice(0, 2000) })
      }
      remover.push([i, fim])
    }
    i = fim
  }

  if (!remover.length) return { conteudo: markdown, flashcards: [] }
  const jaTemMarcador = /^```exercicios\s*$/m.test(markdown)
  const saida = []
  let r = 0
  for (let i = 0; i < linhas.length; i++) {
    if (r < remover.length && i === remover[r][0]) {
      if (r === 0 && !jaTemMarcador) saida.push('```exercicios', '```')
      i = remover[r][1]
      r++
      continue
    }
    saida.push(linhas[i])
  }
  const conteudo = saida.join('\n').replace(/\n{3,}/g, '\n\n')
  return { conteudo, flashcards: [...cartoes.values()] }
}
