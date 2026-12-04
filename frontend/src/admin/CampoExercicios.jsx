import { useRef } from 'react'
import { lerExercicios, MODELO_DE_EXERCICIOS } from '../exercicios'

const contar = (n, um, varios) => `${n} ${n === 1 ? um : varios}`

// O JSON de quiz e flashcards da aula: digitado aqui ou carregado de um arquivo .json.
export default function CampoExercicios({ texto, aoMudar }) {
  const seletor = useRef(null)
  const { dados, erros } = lerExercicios(texto)

  async function aoEscolher(evento) {
    const arquivo = evento.target.files[0]
    if (arquivo) aoMudar(await arquivo.text())
  }

  return (
    <div className="campo campo-json" style={{ flex: '1 1 100%', marginTop: 16 }}>
      <span>Exercícios (JSON) <small className="texto-3" style={{ fontWeight: 400 }}>· quiz e flashcards da aula; aparecem no marcador “Exercícios” do texto ou no fim</small></span>
      <textarea className="mono" value={texto} onChange={(e) => aoMudar(e.target.value)} spellCheck={false}
        placeholder={JSON.stringify(MODELO_DE_EXERCICIOS, null, 2)} aria-invalid={Boolean(erros)} />
      <div className="botoes" style={{ alignItems: 'center', gap: 12 }}>
        {erros && <span className="erro" style={{ margin: 0 }}>{erros.slice(0, 3).join(' ')}{erros.length > 3 && ` (e mais ${erros.length - 3})`}</span>}
        {dados && <span className="json-ok">✓ JSON válido · {contar(dados.quiz.length, 'pergunta', 'perguntas')}, {contar(dados.flashcards.length, 'flashcard', 'flashcards')}</span>}
        {!texto.trim() && <span className="texto-3">Sem exercícios.</span>}
        <span style={{ marginLeft: 'auto' }} />
        {!texto.trim() && <button type="button" className="link-botao" onClick={() => aoMudar(JSON.stringify(MODELO_DE_EXERCICIOS, null, 2))}>Usar modelo</button>}
        {dados && <button type="button" className="link-botao" onClick={() => aoMudar(JSON.stringify(dados, null, 2))}>Formatar</button>}
        <button type="button" className="botao botao-2" onClick={() => { seletor.current.value = ''; seletor.current.click() }}>Enviar .json</button>
        <input ref={seletor} type="file" accept="application/json,.json" hidden onChange={aoEscolher} />
      </div>
    </div>
  )
}
