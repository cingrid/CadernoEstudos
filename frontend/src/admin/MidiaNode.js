import Image from '@tiptap/extension-image'
import { mergeAttributes } from '@tiptap/core'
import { embedDoYoutube, tipoDeMidia } from '../midia.js'

// O nó de imagem do Tiptap, que no editor vira player quando o endereço é áudio, vídeo ou YouTube.
// No Markdown continua sendo ![descrição](endereço).
export const Midia = Image.extend({
  renderHTML({ node, HTMLAttributes }) {
    const { src, alt } = node.attrs
    const comuns = { class: 'midia', 'data-alt': alt ?? '' }
    switch (tipoDeMidia(src)) {
      case 'youtube':
        return ['div', { class: 'midia midia-youtube', 'data-src': src },
          ['iframe', { src: embedDoYoutube(src), title: alt || 'Vídeo do YouTube', allowfullscreen: 'true',
            referrerpolicy: 'strict-origin-when-cross-origin' }]]
      case 'video':
        return ['video', { ...comuns, src, controls: 'true', preload: 'metadata' }]
      case 'audio':
        return ['audio', { ...comuns, src, controls: 'true', preload: 'metadata' }]
      default:
        return ['img', mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, { class: 'midia' })]
    }
  },
}).configure({ inline: false })
