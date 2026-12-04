import { useRef, useState } from 'react'
import { EditorContent, useEditor, useEditorState } from '@tiptap/react'
import { extensoes } from './extensoes'
import { enviarArquivo, TAMANHO_MAXIMO } from './apiAdmin'
import { idDoYoutube } from '../midia'

// Modelos dos blocos com nome. No site, ```checklist vira lista de marcar e ```exercicios é o lugar
// onde entram o quiz e os flashcards do JSON da aula (ver src/blocos.js e src/exercicios.js).
const modelos = {
  checklist: 'Primeiro item\nSegundo item\nTerceiro item',
  exercicios: '',
}

const tiposDeArquivo = {
  imagem: 'image/jpeg,image/png,image/webp,image/gif,image/avif',
  audio: 'audio/mpeg,audio/mp4,audio/x-m4a,audio/aac,audio/ogg,audio/wav,audio/webm,.mp3,.m4a',
  video: 'video/mp4,video/webm,video/quicktime',
}

export default function EditorVisual({ valor, aoMudar, comExercicios = false }) {
  const seletor = useRef(null)
  const [envio, setEnvio] = useState(null)
  const editor = useEditor({
    extensions: extensoes,
    content: valor,
    contentType: 'markdown',
    onUpdate: ({ editor }) => aoMudar(editor.getMarkdown()),
    editorProps: { attributes: { class: 'markdown editor-visual', 'aria-label': 'Conteúdo' } },
  })

  const ativo = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      negrito: e.isActive('bold'),
      italico: e.isActive('italic'),
      h2: e.isActive('heading', { level: 2 }),
      h3: e.isActive('heading', { level: 3 }),
      lista: e.isActive('bulletList'),
      numerada: e.isActive('orderedList'),
      citacao: e.isActive('blockquote'),
      codigo: e.isActive('code'),
      blocoCodigo: e.isActive('codeBlock'),
      link: e.isActive('link'),
      tabela: e.isActive('table'),
      podeDesfazer: e.can().undo(),
      podeRefazer: e.can().redo(),
    }),
  })

  function editarLink() {
    const atual = editor.getAttributes('link').href ?? 'https://'
    const endereco = window.prompt('Endereço do link (deixe vazio para remover)', atual)
    if (endereco === null) return
    const cadeia = editor.chain().focus().extendMarkRange('link')
    if (endereco.trim() === '') cadeia.unsetLink().run()
    else cadeia.setLink({ href: endereco.trim() }).run()
  }

  function escolherArquivo(tipo) {
    seletor.current.accept = tiposDeArquivo[tipo]
    seletor.current.value = ''
    seletor.current.click()
  }

  async function aoEscolherArquivo(evento) {
    const arquivo = evento.target.files[0]
    if (!arquivo) return
    if (arquivo.size > TAMANHO_MAXIMO) {
      setEnvio({ erro: `O arquivo tem ${Math.round(arquivo.size / 1024 / 1024)} MB; o limite é 500 MB.` })
      return
    }
    setEnvio({ nome: arquivo.name, porcentagem: 0 })
    try {
      const blob = await enviarArquivo(arquivo, (porcentagem) => setEnvio({ nome: arquivo.name, porcentagem }))
      const descricao = arquivo.name.replace(/\.[^.]+$/, '')
      editor.chain().focus().setImage({ src: blob.url, alt: descricao }).run()
      setEnvio(null)
    } catch {
      setEnvio({ erro: `Não foi possível enviar "${arquivo.name}". Confira se o BLOB_READ_WRITE_TOKEN está configurado no back-end e tente de novo.` })
    }
  }

  function inserirYoutube() {
    const endereco = window.prompt('Endereço do vídeo no YouTube')
    if (!endereco) return
    if (!idDoYoutube(endereco.trim())) {
      setEnvio({ erro: 'Esse endereço não parece ser de um vídeo do YouTube.' })
      return
    }
    editor.chain().focus().setImage({ src: endereco.trim(), alt: 'Vídeo do YouTube' }).run()
    setEnvio(null)
  }

  const enviando = envio && !envio.erro

  function inserirBloco(linguagem) {
    const conteudo = modelos[linguagem] ? [{ type: 'text', text: modelos[linguagem] }] : []
    editor.chain().focus().insertContent({ type: 'codeBlock', attrs: { language: linguagem }, content: conteudo }).run()
  }

  const botoes = [
    ['B', 'Negrito', ativo.negrito, () => editor.chain().focus().toggleBold().run(), { fontWeight: 700 }],
    ['I', 'Itálico', ativo.italico, () => editor.chain().focus().toggleItalic().run(), { fontStyle: 'italic' }],
    ['H2', 'Título', ativo.h2, () => editor.chain().focus().toggleHeading({ level: 2 }).run()],
    ['H3', 'Subtítulo', ativo.h3, () => editor.chain().focus().toggleHeading({ level: 3 }).run()],
    ['• Lista', 'Lista', ativo.lista, () => editor.chain().focus().toggleBulletList().run()],
    ['1. Lista', 'Lista numerada', ativo.numerada, () => editor.chain().focus().toggleOrderedList().run()],
    ['“ ”', 'Citação', ativo.citacao, () => editor.chain().focus().toggleBlockquote().run()],
    ['Link', 'Link', ativo.link, editarLink],
    ['</>', 'Código no texto', ativo.codigo, () => editor.chain().focus().toggleCode().run(), { fontFamily: 'var(--mono)' }],
    ['{ }', 'Bloco de código', ativo.blocoCodigo, () => editor.chain().focus().toggleCodeBlock().run(), { fontFamily: 'var(--mono)' }],
  ]

  return (
    <div className="editor-caixa">
      <div className="barra-editor" role="toolbar" aria-label="Formatação">
        {botoes.map(([rotulo, titulo, ligado, acao, estilo]) => (
          <button key={titulo} type="button" title={titulo} aria-label={titulo} aria-pressed={ligado}
            className={ligado ? 'ferramenta ligada' : 'ferramenta'} style={estilo}
            onMouseDown={(e) => e.preventDefault()} onClick={acao}>{rotulo}</button>
        ))}
        <span className="separador" />
        {[['Imagem', 'imagem'], ['Áudio', 'audio'], ['Vídeo', 'video']].map(([rotulo, tipo]) => (
          <button key={tipo} type="button" className="ferramenta" title={`Enviar ${rotulo.toLowerCase()}`} disabled={enviando}
            onClick={() => escolherArquivo(tipo)}>{rotulo}</button>
        ))}
        <button type="button" className="ferramenta" title="Vídeo do YouTube" onClick={inserirYoutube}>YouTube</button>
        <span className="separador" />
        {comExercicios && <button type="button" className="ferramenta" title="Marca onde o quiz e os flashcards do JSON aparecem" onClick={() => inserirBloco('exercicios')}>Exercícios</button>}
        <button type="button" className="ferramenta" title="Lista para marcar (checkpoint)" onClick={() => inserirBloco('checklist')}>Checklist</button>
        <button type="button" className="ferramenta" title="Tabela (3 × 3, com cabeçalho)" disabled={ativo.tabela}
          onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}>Tabela</button>
        <input ref={seletor} type="file" hidden onChange={aoEscolherArquivo} />
        <span style={{ marginLeft: 'auto' }} />
        <button type="button" className="ferramenta" title="Desfazer" aria-label="Desfazer" disabled={!ativo.podeDesfazer}
          onClick={() => editor.chain().focus().undo().run()}>↶</button>
        <button type="button" className="ferramenta" title="Refazer" aria-label="Refazer" disabled={!ativo.podeRefazer}
          onClick={() => editor.chain().focus().redo().run()}>↷</button>
      </div>
      {ativo.tabela && (
        <div className="barra-editor barra-tabela" role="toolbar" aria-label="Tabela">
          <span className="texto-3">Tabela:</span>
          {[
            ['+ linha', 'Linha abaixo', () => editor.chain().focus().addRowAfter().run()],
            ['+ coluna', 'Coluna à direita', () => editor.chain().focus().addColumnAfter().run()],
            ['− linha', 'Apagar linha', () => editor.chain().focus().deleteRow().run()],
            ['− coluna', 'Apagar coluna', () => editor.chain().focus().deleteColumn().run()],
            ['Apagar tabela', 'Apagar a tabela inteira', () => editor.chain().focus().deleteTable().run()],
          ].map(([rotulo, titulo, acao]) => (
            <button key={rotulo} type="button" className="ferramenta" title={titulo} onMouseDown={(e) => e.preventDefault()} onClick={acao}>{rotulo}</button>
          ))}
        </div>
      )}
      {envio && (
        <div className={envio.erro ? 'envio erro-envio' : 'envio'} role="status">
          {envio.erro ?? `Enviando ${envio.nome}… ${envio.porcentagem}%`}
          {envio.erro && <button type="button" className="link-botao" onClick={() => setEnvio(null)} style={{ marginLeft: 12 }}>fechar</button>}
          {!envio.erro && <span className="progresso"><span style={{ width: `${envio.porcentagem}%` }} /></span>}
        </div>
      )}
      <EditorContent editor={editor} />
    </div>
  )
}
