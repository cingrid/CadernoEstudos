import StarterKit from '@tiptap/starter-kit'
import { Markdown } from '@tiptap/markdown'
import { TableKit } from '@tiptap/extension-table'
import { Midia } from './MidiaNode.js'

// As extensões do editor visual. A importação de arquivos usa as mesmas,
// para o texto importado sair no mesmo Markdown que o editor salva.
export const extensoes = [
  StarterKit.configure({
    underline: false, // Markdown não tem sublinhado
    link: { openOnClick: false, autolink: true },
  }),
  Markdown,
  Midia,
  TableKit.configure({ table: { resizable: false } }),
]
