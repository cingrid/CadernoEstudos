import { useRef, useState } from 'react'
import { enviarArquivo } from './apiAdmin'

// Capa (miniatura): a imagem vai para o Vercel Blob e o campo guarda só o endereço.
export default function CampoCapa({ valor, aoMudar }) {
  const seletor = useRef(null)
  const [envio, setEnvio] = useState(null)

  async function aoEscolher(evento) {
    const arquivo = evento.target.files[0]
    if (!arquivo) return
    setEnvio({ porcentagem: 0 })
    try {
      const blob = await enviarArquivo(arquivo, (porcentagem) => setEnvio({ porcentagem }))
      aoMudar(blob.url)
      setEnvio(null)
    } catch {
      setEnvio({ erro: `Não foi possível enviar "${arquivo.name}".` })
    }
  }

  return (
    <div className="campo campo-capa">Capa (miniatura)
      <div className="capa-linha">
        {valor ? <img src={valor} alt="" className="capa-previa" /> : <span className="capa-previa capa-vazia">sem capa</span>}
        <span className="capa-acoes">
          <button type="button" className="botao botao-2" disabled={envio && !envio.erro} onClick={() => { seletor.current.value = ''; seletor.current.click() }}>
            {envio && !envio.erro ? `Enviando… ${envio.porcentagem}%` : valor ? 'Trocar capa' : 'Escolher capa'}
          </button>
          {valor && <button type="button" className="link-botao" onClick={() => aoMudar(null)}>remover</button>}
          {envio?.erro && <small className="erro" style={{ margin: 0 }}>{envio.erro}</small>}
          {!envio && <small className="texto-3">Sem capa, o site usa a cor do módulo.</small>}
        </span>
      </div>
      <input ref={seletor} type="file" hidden accept="image/jpeg,image/png,image/webp,image/avif" onChange={aoEscolher} />
    </div>
  )
}
