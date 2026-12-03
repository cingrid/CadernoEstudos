// Áudio, vídeo e YouTube usam a sintaxe de imagem do Markdown: ![descrição](endereço).
// Quem decide o player é a extensão do arquivo ou o endereço do YouTube.

const AUDIO = /\.(mp3|m4a|aac|ogg|oga|wav|weba)$/i
const VIDEO = /\.(mp4|m4v|webm|mov)$/i

export function idDoYoutube(endereco) {
  try {
    const url = new URL(endereco)
    const host = url.hostname.replace(/^www\.|^m\./, '')
    if (host === 'youtu.be') return url.pathname.slice(1) || null
    if (host !== 'youtube.com' && host !== 'youtube-nocookie.com') return null
    if (url.pathname === '/watch') return url.searchParams.get('v')
    const [, tipo, id] = url.pathname.split('/')
    return ['embed', 'shorts', 'live'].includes(tipo) ? id : null
  } catch {
    return null
  }
}

export function tipoDeMidia(endereco = '') {
  if (idDoYoutube(endereco)) return 'youtube'
  const caminho = endereco.split(/[?#]/)[0]
  if (AUDIO.test(caminho)) return 'audio'
  if (VIDEO.test(caminho)) return 'video'
  return 'imagem'
}

export const embedDoYoutube = (endereco) =>
  `https://www.youtube-nocookie.com/embed/${encodeURIComponent(idDoYoutube(endereco))}`
