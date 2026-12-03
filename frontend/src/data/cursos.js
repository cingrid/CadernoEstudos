const cores = ['#cfe3ff', '#d5f0e3', '#ffe3c7', '#f3d9fa', '#fff1b8', '#ffd6d6', '#d6f2f7', '#e3e0ff', '#e8f5c8', '#ffdfee', '#dbe7f0', '#f7e4d0', '#d9f0ff']

const lista = [
  ['Arquitetura orientada a eventos', 'Pub/sub, tópico x subscription, entrega pelo menos uma vez.'],
  ['Setup do projeto', 'Spring Initializr, Java 21, Maven Wrapper e perfis.'],
  ['Service Bus na prática', 'Emulador, publisher de teste, complete, abandon e DLQ.'],
  ['Modelagem e validação', 'Records, Jackson e mensagens inválidas.'],
  ['Cliente REST com OAuth 2.0', 'Token em cache, retry em 401 e timeouts.'],
  ['Classificação de erros e DLQ', 'O que retentar e o que mandar para a DLQ.'],
  ['Testes', 'JUnit 5, Mockito e MockRestServiceServer.'],
  ['Configuração e segredos', 'Variáveis de ambiente e nada de segredo no Git.'],
  ['Design e ciclo de vida', 'Responsabilidades separadas e shutdown limpo.'],
  ['Observabilidade', 'MDC, correlationId, Micrometer e Actuator.'],
  ['Evolução de requisitos', 'Fluxo de retorno, idempotência e upsert.'],
  ['Entrega', 'Dockerfile, GitHub Actions e README.'],
  ['Ferramenta de DLQ', 'Listar, avaliar e reprocessar mensagens.'],
]

export const consumer = {
  slug: 'consumer',
  titulo: 'Consumer de eventos com Spring Boot e Azure Service Bus',
  stack: 'Java 21 · Spring Boot · Azure Service Bus',
  resumo: 'Um curso em 13 módulos para construir, do zero, um serviço que lê eventos de uma fila, valida e atualiza um CRM por API REST. Com testes, observabilidade, Docker e pipeline.',
  modulos: lista.map(([titulo, desc], i) => ({ numero: i + 1, titulo, desc, cor: cores[i], disponivel: i === 0 })),
}

export const formatos = [
  { nome: 'Áudio', desc: 'Roteiro em conversa: o problema e o porquê.' },
  { nome: 'Vídeo', desc: 'Animação curta do conceito.' },
  { nome: 'Texto', desc: 'A aula escrita, com diagramas e links.' },
  { nome: 'Exercício', desc: 'Quiz, flashcards e perguntas abertas.' },
  { nome: 'Prática', desc: 'Laboratório passo a passo no projeto.' },
  { nome: 'Checkpoint', desc: 'Critério de pronto e commit.' },
]
