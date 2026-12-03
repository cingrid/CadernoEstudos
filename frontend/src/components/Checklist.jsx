import { useState } from 'react'
import { useLocation } from 'react-router'
import { lerChecklist } from '../blocos'

// As marcações ficam salvas neste navegador, por página.
export default function Checklist({ texto }) {
  const { pathname } = useLocation()
  const itens = lerChecklist(texto)
  const chave = `caderno:checklist:${pathname}`
  const [marcados, setMarcados] = useState(() => {
    try { return JSON.parse(localStorage.getItem(chave)) ?? [] } catch { return [] }
  })

  function alternar(item) {
    const novos = marcados.includes(item) ? marcados.filter((m) => m !== item) : [...marcados, item]
    setMarcados(novos)
    try { localStorage.setItem(chave, JSON.stringify(novos)) } catch { /* navegação privada: só não salva */ }
  }

  return (
    <div className="checklist">
      {itens.map((item) => (
        <label key={item} className="check">
          <input type="checkbox" checked={marcados.includes(item)} onChange={() => alternar(item)} /> {item}
        </label>
      ))}
    </div>
  )
}
