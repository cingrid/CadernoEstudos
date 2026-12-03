export const areas = [
  { nome: 'Cursos', info: '1 curso', cor: '#cfe3ff', ancora: '#cursos' },
  { nome: 'Pós-graduação', info: 'Infnet', cor: '#d5f0e3', ancora: '#pos' },
  { nome: 'Projetos', info: '2 projetos', cor: '#ffe3c7', ancora: '#projetos' },
  { nome: 'Certificações', info: '2 em estudo', cor: '#f3d9fa', ancora: '#certificacoes' },
]

export const etapas = [
  { tag: 'etapa-1', desc: 'Organização por domínio, validação, exceções, Spring Data e Swagger.' },
  { tag: 'etapa-2', desc: 'Microsserviço independente, OpenFeign e DTOs.' },
  { tag: 'etapa-3', desc: 'Profiles, Config Server, MySQL, Docker e Docker Compose.' },
  { tag: 'etapa-4', desc: 'RabbitMQ e Spring Batch.' },
]

export const projetos = [
  { nome: 'address-sync-consumer', desc: 'Consumer de eventos do Azure Service Bus para um CRM, construído no curso.', stack: 'Java 21 · Spring Boot', link: '/cursos/consumer' },
  { nome: 'skoob-api', desc: 'Registro de leituras em microsserviços, projeto da pós.', stack: 'Spring Boot · MySQL · Docker', link: '/#pos' },
]

export const certificacoes = [
  { nome: 'Oracle Java SE 21 Developer', codigo: '1Z0-830 · estudando', cor: '#ffd6d6' },
  { nome: 'Microsoft Certified: Azure Fundamentals', codigo: 'AZ-900', cor: '#d6f2f7' },
]
