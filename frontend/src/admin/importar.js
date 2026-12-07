import { Editor } from '@tiptap/core'
import { extensoes } from './extensoes'
import { enviarArquivo } from './apiAdmin'
import { extrairFlashcards } from './extrairFlashcards'

export const TIPOS_IMPORTAVEIS = '.md,.markdown,text/markdown,.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document'

// Passa o conteúdo por um editor invisível com as mesmas extensões do editor visual:
// o que ele não conhece cai fora, e o resultado é o Markdown que o editor salvaria.
function noFormatoDoEditor(conteudo, contentType) {
  const editor = new Editor({ extensions: extensoes, content: conteudo, contentType })
  const markdown = editor.getMarkdown()
  editor.destroy()
  return markdown
}

// Markdown: o título vem do front matter (title: ...) ou do primeiro "# Título".
function lerMarkdown(texto) {
  let titulo = null
  let corpo = texto.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
  const frontMatter = corpo.match(/^---\n([\s\S]*?)\n---\n/)
  if (frontMatter) {
    titulo = frontMatter[1].match(/^title:\s*["']?(.+?)["']?\s*$/m)?.[1] ?? null
    corpo = corpo.slice(frontMatter[0].length)
  }
  const h1 = corpo.match(/^\s*# (.+)\n/)
  if (h1) {
    titulo ??= h1[1].trim()
    corpo = corpo.slice(h1[0].length)
  }
  return { titulo, conteudo: noFormatoDoEditor(corpo.trim(), 'markdown') }
}

// Word: o mammoth converte para HTML; as imagens vão para o Vercel Blob no caminho.
async function lerWord(arquivo, aoProgredir) {
  const { default: mammoth } = await import('mammoth/mammoth.browser.js')
  let enviadas = 0
  const resultado = await mammoth.convertToHtml({ arrayBuffer: await arquivo.arrayBuffer() }, {
    // O estilo "Título" do Word vira h1 (o título da publicação); "Subtítulo", parágrafo comum.
    styleMap: ["p[style-name='Title'] => h1:fresh", "p[style-name='Subtitle'] => p:fresh"],
    convertImage: mammoth.images.imgElement(async (imagem) => {
      const extensao = imagem.contentType.split('/')[1]?.replace('jpeg', 'jpg') ?? 'png'
      const nome = `${arquivo.name.replace(/\.docx$/i, '')}-imagem-${++enviadas}.${extensao}`
      aoProgredir?.(`Enviando ${nome}…`)
      const blob = await enviarArquivo(new File([await imagem.readAsArrayBuffer()], nome, { type: imagem.contentType }))
      return { src: blob.url, alt: imagem.altText || '' }
    }),
  })
  const doc = new DOMParser().parseFromString(resultado.value, 'text/html')
  // O primeiro h1 vira o título da publicação. Se sobrar h1 (seções em "Título 1"),
  // todos os títulos descem um nível (h1→h2, h2→h3...), para a hierarquia continuar a mesma.
  const primeiro = doc.body.querySelector('h1')
  const titulo = primeiro?.textContent.trim() || null
  primeiro?.remove()
  if (doc.body.querySelector('h1')) {
    doc.body.querySelectorAll('h1, h2, h3, h4, h5').forEach((h) => {
      const menor = doc.createElement(`h${Number(h.tagName[1]) + 1}`)
      menor.innerHTML = h.innerHTML
      h.replaceWith(menor)
    })
  }
  // Word põe a primeira linha da tabela como linha comum; aqui ela vira cabeçalho.
  doc.body.querySelectorAll('table').forEach((tabela) => {
    const linha = tabela.querySelector('tr')
    if (linha && !linha.querySelector('th')) linha.querySelectorAll('td').forEach((td) => { const th = doc.createElement('th'); th.innerHTML = td.innerHTML; td.replaceWith(th) })
  })
  const avisos = resultado.messages.filter((m) => m.type === 'warning' && !m.message.startsWith('Unrecognised paragraph style')).length
  return { titulo, conteudo: noFormatoDoEditor(doc.body.innerHTML, 'html'), imagens: enviadas, avisos }
}

async function lerArquivo(arquivo, aoProgredir) {
  const nome = arquivo.name.toLowerCase()
  if (nome.endsWith('.docx')) return lerWord(arquivo, aoProgredir)
  if (nome.endsWith('.md') || nome.endsWith('.markdown')) return { ...lerMarkdown(await arquivo.text()), imagens: 0, avisos: 0 }
  throw new Error('Formato não aceito. Use .md ou .docx.')
}

/**
 * Lê um .md ou .docx e devolve { titulo, conteudo (Markdown), imagens, avisos, flashcards }.
 * Com comFlashcards (aulas), as tabelas da seção "Flashcards" viram flashcards e saem do texto.
 */
export async function importarArquivo(arquivo, aoProgredir, { comFlashcards = false } = {}) {
  const lido = await lerArquivo(arquivo, aoProgredir)
  if (!comFlashcards) return { ...lido, flashcards: [] }
  const { conteudo, flashcards } = extrairFlashcards(lido.conteudo)
  return { ...lido, conteudo, flashcards }
}
