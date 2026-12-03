export class NaoEncontrado extends Error {}

async function buscar(caminho, signal) {
  const resposta = await fetch(caminho, { signal })
  if (resposta.status === 404) throw new NaoEncontrado()
  if (!resposta.ok) throw new Error(`Erro ${resposta.status} em ${caminho}`)
  return resposta.json()
}

export const listarPublicacoes = ({ pagina = 0, tamanho = 10 }, signal) =>
  buscar(`/api/publicacoes?pagina=${pagina}&tamanho=${tamanho}`, signal)

export const buscarPublicacao = (slug, signal) =>
  buscar(`/api/publicacoes/${encodeURIComponent(slug)}`, signal)

export const listarCursos = (signal) => buscar('/api/cursos', signal)

export const buscarCurso = (slug, signal) =>
  buscar(`/api/cursos/${encodeURIComponent(slug)}`, signal)

export const buscarAula = (slug, numero, signal) =>
  buscar(`/api/cursos/${encodeURIComponent(slug)}/modulos/${encodeURIComponent(numero)}`, signal)

export const buscarConteudoDoSite = (signal) => buscar('/api/site', signal)

export const buscarNoSite = (termo, signal) =>
  buscar(`/api/busca?${new URLSearchParams({ q: termo })}`, signal)

export const formatarData = (iso) =>
  new Date(iso).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })

export const nomeDoTipo = { AULA: 'Aula', POST: 'Post', PROJETO: 'Projeto', NOTA: 'Nota', CURSO: 'Curso' }
