CREATE TABLE publicacao (
    id            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    tipo          VARCHAR(20)  NOT NULL CHECK (tipo IN ('AULA', 'POST', 'PROJETO', 'NOTA')),
    status        VARCHAR(20)  NOT NULL CHECK (status IN ('RASCUNHO', 'PUBLICADO')),
    titulo        VARCHAR(200) NOT NULL,
    slug          VARCHAR(200) NOT NULL UNIQUE,
    resumo        VARCHAR(500),
    conteudo      TEXT         NOT NULL,
    criado_em     TIMESTAMPTZ  NOT NULL DEFAULT now(),
    atualizado_em TIMESTAMPTZ  NOT NULL DEFAULT now(),
    publicado_em  TIMESTAMPTZ
);
