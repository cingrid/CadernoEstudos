import { embedDoYoutube, tipoDeMidia } from '../midia'

// Usado pelo react-markdown no lugar de <img>: mostra imagem, áudio, vídeo ou YouTube.
export default function Midia({ src, alt, title }) {
  switch (tipoDeMidia(src)) {
    case 'youtube':
      return (
        <span className="midia midia-youtube">
          <iframe src={embedDoYoutube(src)} title={alt || 'Vídeo do YouTube'} loading="lazy"
            allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin" />
        </span>
      )
    case 'video':
      return <video className="midia" src={src} title={alt || title} controls preload="metadata" />
    case 'audio':
      return <audio className="midia" src={src} title={alt || title} controls preload="metadata" />
    default:
      return <img className="midia" src={src} alt={alt ?? ''} title={title} loading="lazy" />
  }
}
