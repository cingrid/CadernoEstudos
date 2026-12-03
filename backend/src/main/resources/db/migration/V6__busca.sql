-- Busca por assunto com a busca textual do Postgres.
-- A configuração "caderno" é a do português sem acentos: "configuracao" encontra "Configuração",
-- e "evento" encontra "eventos" (as palavras são reduzidas ao radical).
CREATE EXTENSION IF NOT EXISTS unaccent;

CREATE TEXT SEARCH CONFIGURATION caderno (COPY = portuguese);
ALTER TEXT SEARCH CONFIGURATION caderno
    ALTER MAPPING FOR hword, hword_part, word WITH unaccent, portuguese_stem;

-- O texto já processado fica guardado numa coluna que o Postgres mantém sozinho.
-- Pesos: título (A) vale mais que resumo (B), que vale mais que o conteúdo (C).
ALTER TABLE publicacao ADD COLUMN busca tsvector GENERATED ALWAYS AS (
    setweight(to_tsvector('caderno', coalesce(titulo, '')), 'A') ||
    setweight(to_tsvector('caderno', coalesce(resumo, '')), 'B') ||
    setweight(to_tsvector('caderno', coalesce(conteudo, '')), 'C')
) STORED;

CREATE INDEX publicacao_busca_idx ON publicacao USING GIN (busca);
