import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { entrar } from './apiAdmin'

export default function Entrar() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [erro, setErro] = useState(null)
  const [enviando, setEnviando] = useState(false)

  async function aoEnviar(evento) {
    evento.preventDefault()
    const dados = new FormData(evento.currentTarget)
    setEnviando(true)
    setErro(null)
    try {
      await entrar(dados.get('usuario'), dados.get('senha'))
      navigate(state?.volta ?? '/admin', { replace: true })
    } catch (e) {
      setErro({
        401: 'Usuário ou senha incorretos.',
        429: 'Muitas tentativas erradas. Espere 15 minutos e tente de novo.',
      }[e.status] ?? 'Não foi possível entrar agora.')
      setEnviando(false)
    }
  }

  return (
    <main className="container entrar">
      <h1>Entrar no painel</h1>
      <form onSubmit={aoEnviar} className="cartao formulario">
        <label className="campo">Usuário<input name="usuario" autoComplete="username" required autoFocus /></label>
        <label className="campo">Senha<input name="senha" type="password" autoComplete="current-password" required /></label>
        {erro && <p className="erro">{erro}</p>}
        <button type="submit" className="botao" disabled={enviando}>{enviando ? 'Entrando…' : 'Entrar'}</button>
      </form>
    </main>
  )
}
