-- O curso e os 13 módulos que estavam fixos no front (src/data/cursos.js),
-- e o Módulo 01, que estava fixo em src/pages/Aula.jsx, como uma aula publicada.

INSERT INTO curso (slug, titulo, stack, chamada, resumo, sobre)
VALUES (
    'consumer',
    'Consumer de eventos com Spring Boot e Azure Service Bus',
    'Java 21 · Spring Boot · Azure Service Bus',
    'Mensageria, OAuth 2.0, DLQ, testes, observabilidade e pipeline, construindo um serviço do zero.',
    'Um curso em 13 módulos para construir, do zero, um serviço que lê eventos de uma fila, valida e atualiza um CRM por API REST. Com testes, observabilidade, Docker e pipeline.',
    $md$Um sistema de cadastro publica o evento “cliente atualizou endereço” num tópico. O consumer lê a mensagem, valida e atualiza o cliente no CRM. O que não dá para processar vai para a Dead Letter Queue, com o motivo registrado.

```
cadastro ──► tópico ──► subscription
                            │
                            ▼
                  address-sync-consumer
                     │            │
                     ▼            ▼
                CRM (PATCH)   Dead Letter Queue
```$md$
);

INSERT INTO publicacao (tipo, status, titulo, slug, resumo, conteudo, publicado_em)
VALUES (
    'AULA',
    'PUBLICADO',
    'Arquitetura orientada a eventos',
    'consumer-01-arquitetura-orientada-a-eventos',
    'Por que existe um consumer entre quem publica o evento e o CRM, e como tópico, subscription e fila se encaixam.',
    $md$## 1. Áudio

*Por que não chamar o CRM direto?* · em produção

## 2. Vídeo

*Um evento do publisher até as subscriptions* · em produção

## 3. Texto

Quando o sistema de cadastro chama o CRM direto, os dois ficam presos um ao outro: se o CRM cai ou fica lento, o cadastro também sofre. Com mensageria, o cadastro publica o evento e segue a vida. Quem consome lê no próprio ritmo.

### Fila x tópico

Numa **fila**, cada mensagem é entregue a um único consumidor. Num **tópico**, cada **subscription** recebe a sua própria cópia, então vários sistemas podem reagir ao mesmo evento sem um saber do outro.

> **Entrega pelo menos uma vez:** a mesma mensagem pode chegar mais de uma vez. O consumer precisa estar preparado para isso (é o assunto do Módulo 11).

Documentação: [Azure Service Bus – Microsoft Learn](https://learn.microsoft.com/azure/service-bus-messaging/)

## 4. Exercício

```quiz
Dois sistemas precisam reagir ao mesmo evento “cliente atualizou endereço”. O que usar?
( ) Uma fila, com os dois sistemas lendo dela
(x) Um tópico com uma subscription para cada sistema
( ) O cadastro chama os dois sistemas por REST
certo: Isso. Cada subscription recebe a sua cópia do evento.
errado: Ainda não. Numa fila, cada mensagem vai para um consumidor só.
```

## 5. Prática

Você vai fazer os passos a seguir porque o repositório é onde o curso inteiro vai morar, e o diagrama no README é a primeira coisa que alguém vê.

```bash
mkdir address-sync-consumer
cd address-sync-consumer
git init
touch README.md
```

## 6. Checkpoint

```checklist
Explico o fluxo em 2 minutos, sem consultar nada
Diagrama da arquitetura no README
Primeiro commit no GitHub
```$md$,
    now()
);

INSERT INTO modulo (curso_id, numero, titulo, descricao, duracao, cor, publicacao_id)
SELECT c.id, m.numero, m.titulo, m.descricao, m.duracao, m.cor,
       CASE WHEN m.numero = 1 THEN (SELECT id FROM publicacao WHERE slug = 'consumer-01-arquitetura-orientada-a-eventos') END
FROM curso c,
     (VALUES
        (1,  'Arquitetura orientada a eventos', 'Pub/sub, tópico x subscription, entrega pelo menos uma vez.', 'cerca de 2 h', '#cfe3ff'),
        (2,  'Setup do projeto',                'Spring Initializr, Java 21, Maven Wrapper e perfis.',         NULL, '#d5f0e3'),
        (3,  'Service Bus na prática',          'Emulador, publisher de teste, complete, abandon e DLQ.',      NULL, '#ffe3c7'),
        (4,  'Modelagem e validação',           'Records, Jackson e mensagens inválidas.',                     NULL, '#f3d9fa'),
        (5,  'Cliente REST com OAuth 2.0',      'Token em cache, retry em 401 e timeouts.',                    NULL, '#fff1b8'),
        (6,  'Classificação de erros e DLQ',    'O que retentar e o que mandar para a DLQ.',                   NULL, '#ffd6d6'),
        (7,  'Testes',                          'JUnit 5, Mockito e MockRestServiceServer.',                   NULL, '#d6f2f7'),
        (8,  'Configuração e segredos',         'Variáveis de ambiente e nada de segredo no Git.',             NULL, '#e3e0ff'),
        (9,  'Design e ciclo de vida',          'Responsabilidades separadas e shutdown limpo.',               NULL, '#e8f5c8'),
        (10, 'Observabilidade',                 'MDC, correlationId, Micrometer e Actuator.',                  NULL, '#ffdfee'),
        (11, 'Evolução de requisitos',          'Fluxo de retorno, idempotência e upsert.',                    NULL, '#dbe7f0'),
        (12, 'Entrega',                         'Dockerfile, GitHub Actions e README.',                        NULL, '#f7e4d0'),
        (13, 'Ferramenta de DLQ',               'Listar, avaliar e reprocessar mensagens.',                    NULL, '#d9f0ff')
     ) AS m (numero, titulo, descricao, duracao, cor)
WHERE c.slug = 'consumer';
