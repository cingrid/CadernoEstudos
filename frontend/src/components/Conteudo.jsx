import Markdown from 'react-markdown'
import Midia from './Midia'
import Quiz from './Quiz'
import Checklist from './Checklist'
import { paraSlug } from '../admin/slug'

const LinkMarkdown = ({ href, children }) =>
  href?.startsWith('http')
    ? <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
    : <a href={href}>{children}</a>

const textoDe = (filhos) => [filhos].flat().map((f) => (typeof f === 'string' ? f : '')).join('')

// Títulos com id, para o índice da aula levar até eles.
const Titulo2 = ({ children }) => <h2 id={paraSlug(textoDe(children))}>{children}</h2>

// ```quiz e ```checklist viram componentes; os outros blocos continuam código.
function Bloco({ node, children }) {
  const codigo = node?.children?.[0]
  const linguagem = codigo?.properties?.className?.[0]?.replace('language-', '')
  const texto = codigo?.children?.map((c) => c.value ?? '').join('') ?? ''
  if (linguagem === 'quiz') return <Quiz texto={texto} />
  if (linguagem === 'checklist') return <Checklist texto={texto} />
  return <pre>{children}</pre>
}

export default function Conteudo({ children }) {
  return (
    <Markdown components={{ a: LinkMarkdown, img: Midia, h2: Titulo2, pre: Bloco }}>{children}</Markdown>
  )
}
