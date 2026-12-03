import { upload } from '@vercel/blob/client'
import { paraSlug } from './slug'

export class ErroApi extends Error {
  constructor(status) {
    super(`Erro ${status}`)
    this.status = status
  }
}

const lerCookie = (nome) =>
  document.cookie.split('; ').find((c) => c.startsWith(`${nome}=`))?.slice(nome.length + 1)

// O back-end manda o cookie XSRF-TOKEN em qualquer resposta da API.
// Se ainda não temos o cookie, uma chamada simples basta para recebê-lo.
async function tokenCsrf() {
  if (!lerCookie('XSRF-TOKEN')) await fetch('/api/ping')
  return decodeURIComponent(lerCookie('XSRF-TOKEN') ?? '')
}

async function chamar(caminho, { metodo = 'GET', corpo, signal } = {}) {
  const headers = {}
  if (metodo !== 'GET') headers['X-XSRF-TOKEN'] = await tokenCsrf()
  if (corpo !== undefined) headers['Content-Type'] = 'application/json'
  const resposta = await fetch(caminho, {
    method: metodo,
    headers,
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
    signal,
  })
  if (!resposta.ok) throw new ErroApi(resposta.status)
  return resposta.status === 204 ? null : resposta.json()
}

export const entrar = (usuario, senha) => chamar('/api/auth/login', { metodo: 'POST', corpo: { usuario, senha } })
export const sair = () => chamar('/api/auth/sair', { metodo: 'POST' })
export const quemSou = (signal) => chamar('/api/admin/eu', { signal })

const base = '/api/admin/publicacoes'
export const listar = ({ status, pagina }, signal) =>
  chamar(`${base}?pagina=${pagina}${status ? `&status=${status}` : ''}`, { signal })
export const buscar = (id, signal) => chamar(`${base}/${id}`, { signal })
export const criar = (dados) => chamar(base, { metodo: 'POST', corpo: dados })
export const salvar = (id, dados) => chamar(`${base}/${id}`, { metodo: 'PUT', corpo: dados })
export const excluir = (id) => chamar(`${base}/${id}`, { metodo: 'DELETE' })

export const TAMANHO_MAXIMO = 500 * 1024 * 1024 // o mesmo limite do back-end

// O arquivo vai do navegador direto para o Vercel Blob; o back-end só gera o token.
export async function enviarArquivo(arquivo, aoProgredir) {
  const ponto = arquivo.name.lastIndexOf('.')
  const nome = paraSlug(ponto > 0 ? arquivo.name.slice(0, ponto) : arquivo.name) || 'arquivo'
  const extensao = ponto > 0 ? arquivo.name.slice(ponto + 1).toLowerCase() : ''
  return upload(`midia/${nome.slice(0, 80)}.${extensao}`, arquivo, {
    access: 'public',
    handleUploadUrl: '/api/admin/midia/token',
    headers: { 'X-XSRF-TOKEN': await tokenCsrf() },
    multipart: arquivo.size > 20 * 1024 * 1024,
    onUploadProgress: ({ percentage }) => aoProgredir?.(Math.round(percentage)),
  })
}
