CREATE TABLE curso (
    id            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    slug          VARCHAR(100)  NOT NULL UNIQUE,
    titulo        VARCHAR(200)  NOT NULL,
    stack         VARCHAR(200),
    chamada       VARCHAR(300),
    resumo        VARCHAR(1000),
    sobre         TEXT,
    criado_em     TIMESTAMPTZ   NOT NULL DEFAULT now(),
    atualizado_em TIMESTAMPTZ   NOT NULL DEFAULT now()
);

CREATE TABLE modulo (
    id            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    curso_id      BIGINT       NOT NULL REFERENCES curso (id) ON DELETE CASCADE,
    numero        INT          NOT NULL CHECK (numero > 0),
    titulo        VARCHAR(200) NOT NULL,
    descricao     VARCHAR(500),
    duracao       VARCHAR(40),
    cor           VARCHAR(7)   NOT NULL DEFAULT '#cfe3ff' CHECK (cor ~ '^#[0-9a-fA-F]{6}$'),
    publicacao_id BIGINT       UNIQUE REFERENCES publicacao (id) ON DELETE SET NULL,
    UNIQUE (curso_id, numero)
);
