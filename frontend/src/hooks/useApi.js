import { useEffect, useState } from 'react'
import { NaoEncontrado } from '../api'

// Busca dados quando a chave muda e descarta respostas de uma chave antiga.
export default function useApi(chave, carregar) {
  const [estado, setEstado] = useState({ chave: null })

  useEffect(() => {
    const controle = new AbortController()
    carregar(controle.signal)
      .then((dados) => setEstado({ chave, dados }))
      .catch((e) => {
        if (e.name === 'AbortError') return
        setEstado({ chave, erro: e instanceof NaoEncontrado ? 'nao-encontrado' : 'falha' })
      })
    return () => controle.abort()
    // carregar muda a cada render; a chave é o que define uma nova busca
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chave])

  return estado.chave === chave ? estado : { carregando: true }
}
