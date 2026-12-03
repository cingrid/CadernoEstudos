-- Conteúdo da página inicial que estava fixo em frontend/src/data/site.js, agora editável pelo painel.
-- "ordem" guarda a posição na lista (0, 1, 2...).

CREATE TABLE pos (
    id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    ordem       INT          NOT NULL,
    titulo      VARCHAR(200) NOT NULL,
    instituicao VARCHAR(200),
    previsao    VARCHAR(200),
    situacao    VARCHAR(100),
    descricao   VARCHAR(1000)
);

CREATE TABLE pos_etapa (
    pos_id    BIGINT       NOT NULL REFERENCES pos (id) ON DELETE CASCADE,
    ordem     INT          NOT NULL,
    tag       VARCHAR(100) NOT NULL,
    descricao VARCHAR(500),
    PRIMARY KEY (pos_id, ordem)
);

CREATE TABLE projeto (
    id        BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    ordem     INT          NOT NULL,
    nome      VARCHAR(200) NOT NULL,
    descricao VARCHAR(500),
    stack     VARCHAR(200),
    link      VARCHAR(1000)
);

CREATE TABLE certificacao (
    id        BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    ordem     INT          NOT NULL,
    nome      VARCHAR(200) NOT NULL,
    codigo    VARCHAR(200),
    cor       VARCHAR(7)   NOT NULL DEFAULT '#ffd6d6' CHECK (cor ~ '^#[0-9a-fA-F]{6}$'),
    concluida BOOLEAN      NOT NULL DEFAULT false
);

WITH skoob AS (
    INSERT INTO pos (ordem, titulo, instituicao, previsao, situacao, descricao)
    VALUES (0, 'skoob-api', 'Infnet', 'conclusão prevista em 2027', 'Em andamento',
            'API de registro de leituras que evolui para microsserviços, uma etapa por tag no Git.')
    RETURNING id
)
INSERT INTO pos_etapa (pos_id, ordem, tag, descricao)
SELECT skoob.id, e.ordem, e.tag, e.descricao
FROM skoob, (VALUES
    (0, 'etapa-1', 'Organização por domínio, validação, exceções, Spring Data e Swagger.'),
    (1, 'etapa-2', 'Microsserviço independente, OpenFeign e DTOs.'),
    (2, 'etapa-3', 'Profiles, Config Server, MySQL, Docker e Docker Compose.'),
    (3, 'etapa-4', 'RabbitMQ e Spring Batch.')
) AS e (ordem, tag, descricao);

INSERT INTO projeto (ordem, nome, descricao, stack, link) VALUES
    (0, 'address-sync-consumer', 'Consumer de eventos do Azure Service Bus para um CRM, construído no curso.', 'Java 21 · Spring Boot', '/cursos/consumer'),
    (1, 'skoob-api', 'Registro de leituras em microsserviços, projeto da pós.', 'Spring Boot · MySQL · Docker', '/#pos');

INSERT INTO certificacao (ordem, nome, codigo, cor) VALUES
    (0, 'Oracle Java SE 21 Developer', '1Z0-830 · estudando', '#ffd6d6'),
    (1, 'Microsoft Certified: Azure Fundamentals', 'AZ-900', '#d6f2f7');
