import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Midia from './Midia'
import Exercicios from './Exercicios'
import Checklist from './Checklist'
import { paraSlug } from '../admin/slug'

const LinkMarkdown = ({ href, children }) =>
  href?.startsWith('http')
    ? <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
    : <a href={href}>{children}</a>

const textoDe = (filhos) => [filhos].flat().map((f) => (typeof f === 'string' ? f : '')).join('')

// Títulos com id, para o índice da aula levar até eles.
const Titulo2 = ({ children }) => <h2 id={paraSlug(textoDe(children))}>{children}</h2>

// ```checklist vira lista de marcar e ```exercicios mostra o quiz e os flashcards; os outros blocos continuam código.
function Bloco({ node, children, exercicios }) {
  const codigo = node?.children?.[0]
  const linguagem = codigo?.properties?.className?.[0]?.replace('language-', '')
  const texto = codigo?.children?.map((c) => c.value ?? '').join('') ?? ''
  if (linguagem === 'exercicios') return <Exercicios dados={exercicios} />
  if (linguagem === 'checklist') return <Checklist texto={texto} />
  return <pre>{children}</pre>
}

// Tabela larga rola de lado em vez de estourar a página no celular.
const Tabela = ({ children }) => <div className="tabela-rolagem"><table>{children}</table></div>

const temMarcador = (texto) => /^```exercicios\s*$/m.test(texto ?? '')

// Os exercícios aparecem onde está o marcador ```exercicios; sem marcador, no fim do texto.
export default function Conteudo({ children, exercicios }) {
  return (
    <>
      <Markdown remarkPlugins={[remarkGfm]} components={{ a: LinkMarkdown, img: Midia, h2: Titulo2, table: Tabela, pre: (props) => <Bloco {...props} exercicios={exercicios} /> }}>{children}</Markdown>
      {exercicios && !temMarcador(children) && <Exercicios dados={exercicios} />}
    </>
  )
}
