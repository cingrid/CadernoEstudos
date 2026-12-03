import { useEffect, useState } from 'react'
import { listarPublicacoes } from '../api'

export default function usePaginaDePublicacoes(pagina, tamanho) {
  const chave = `${pagina}-${tamanho}`
  const [estado, setEstado] = useState({ chave: null })

  useEffect(() => {
    const controle = new AbortController()
    listarPublicacoes({ pagina, tamanho }, controle.signal)
      .then((dados) => setEstado({ chave, dados }))
      .catch((e) => { if (e.name !== 'AbortError') setEstado({ chave, erro: true }) })
    return () => controle.abort()
  }, [chave, pagina, tamanho])

  return estado.chave === chave ? estado : { carregando: true }
}
