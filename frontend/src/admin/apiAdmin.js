import { upload } from '@vercel/blob/client'
import { paraSlug } from './slug'

export class ErroApi extends Error {
  constructor(status, detalhe) {
    super(`Erro ${status}`)
    this.status = status
    this.detalhe = detalhe // o motivo que o back-end escreveu (campo "detail" do Problem Details)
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
  if (!resposta.ok) {
    const problema = await resposta.json().catch(() => null)
    throw new ErroApi(resposta.status, problema?.detail)
  }
  return resposta.status === 204 ? null : resposta.json()
}

export const entrar = (usuario, senha) => chamar('/api/auth/login', { metodo: 'POST', corpo: { usuario, senha } })
export const sair = () => chamar('/api/auth/sair', { metodo: 'POST' })
export const quemSou = (signal) => chamar('/api/admin/eu', { signal })

const base = '/api/admin/publicacoes'
export const listar = ({ status, tipo, pagina, tamanho = 20 }, signal) =>
  chamar(`${base}?${new URLSearchParams({ pagina, tamanho, ...(status && { status }), ...(tipo && { tipo }) })}`, { signal })
export const buscar = (id, signal) => chamar(`${base}/${id}`, { signal })
export const criar = (dados) => chamar(base, { metodo: 'POST', corpo: dados })
export const salvar = (id, dados) => chamar(`${base}/${id}`, { metodo: 'PUT', corpo: dados })
export const excluir = (id) => chamar(`${base}/${id}`, { metodo: 'DELETE' })

// Todas as aulas, para escolher qual vai em cada módulo (de 50 em 50).
export async function listarAulas(signal) {
  const aulas = []
  for (let pagina = 0; ; pagina++) {
    const dados = await listar({ tipo: 'AULA', pagina, tamanho: 50 }, signal)
    aulas.push(...dados.itens)
    if (pagina + 1 >= dados.totalPaginas) return aulas
  }
}

const cursos = '/api/admin/cursos'
export const listarCursos = (signal) => chamar(cursos, { signal })
export const buscarCurso = (id, signal) => chamar(`${cursos}/${id}`, { signal })
export const criarCurso = (dados) => chamar(cursos, { metodo: 'POST', corpo: dados })
export const salvarCurso = (id, dados) => chamar(`${cursos}/${id}`, { metodo: 'PUT', corpo: dados })

// Em qual curso e módulo está uma aula (null quando em nenhum).
const modulo = (id) => `/api/admin/aulas/${id}/modulo`
export const moduloDaAula = (id, signal) => chamar(modulo(id), { signal }).then((dados) => dados ?? null)
export const ligarAula = (id, cursoId, numero) => chamar(modulo(id), { metodo: 'PUT', corpo: { cursoId, numero } })
export const soltarAula = (id) => chamar(modulo(id), { metodo: 'DELETE' })

// Página inicial: cada lista é salva inteira, na ordem em que está.
const site = '/api/admin/site'
export const salvarPos = (lista) => chamar(`${site}/pos`, { metodo: 'PUT', corpo: lista })
export const salvarProjetos = (lista) => chamar(`${site}/projetos`, { metodo: 'PUT', corpo: lista })
export const salvarCertificacoes = (lista) => chamar(`${site}/certificacoes`, { metodo: 'PUT', corpo: lista })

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
