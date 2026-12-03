package br.com.ingridmunhoz.caderno.busca;

import java.util.List;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Service;

@Service
class BuscaService {

    static final int LIMITE = 50;

    // Cursos e publicações publicadas num só resultado, do mais relevante para o menos.
    // Rascunhos nunca entram: o filtro status = 'PUBLICADO' está no próprio SQL.
    private static final String SQL = """
            WITH consulta AS (SELECT websearch_to_tsquery('caderno', :termo) AS q)
            SELECT * FROM (
                SELECT 'CURSO' AS tipo, c.titulo, c.stack AS contexto, c.chamada AS resumo, c.capa,
                       '/cursos/' || c.slug AS link,
                       ts_rank(d.doc, consulta.q) * 2 AS relevancia,
                       ts_headline('caderno', coalesce(c.resumo, '') || ' ' || coalesce(c.sobre, '') || ' ' || d.modulos,
                                   consulta.q, :opcoes) AS trecho,
                       NULL::timestamptz AS data
                FROM curso c
                CROSS JOIN consulta
                CROSS JOIN LATERAL (
                    SELECT coalesce(string_agg(m.titulo || '. ' || coalesce(m.descricao, ''), ' ' ORDER BY m.numero), '') AS modulos
                    FROM modulo m WHERE m.curso_id = c.id
                ) mods
                CROSS JOIN LATERAL (
                    SELECT setweight(to_tsvector('caderno', c.titulo), 'A')
                        || setweight(to_tsvector('caderno', coalesce(c.chamada, '') || ' ' || coalesce(c.resumo, '')), 'B')
                        || setweight(to_tsvector('caderno', coalesce(c.sobre, '') || ' ' || mods.modulos), 'C') AS doc,
                           mods.modulos
                ) d
                WHERE d.doc @@ consulta.q

                UNION ALL

                SELECT p.tipo, p.titulo,
                       CASE WHEN m.id IS NOT NULL THEN cu.titulo || ' · Módulo ' || m.numero END AS contexto,
                       p.resumo, p.capa,
                       CASE WHEN m.id IS NOT NULL THEN '/cursos/' || cu.slug || '/' || m.numero
                            ELSE '/publicacoes/' || p.slug END AS link,
                       ts_rank(p.busca, consulta.q) AS relevancia,
                       ts_headline('caderno', p.conteudo, consulta.q, :opcoes) AS trecho,
                       p.publicado_em AS data
                FROM publicacao p
                CROSS JOIN consulta
                LEFT JOIN modulo m ON m.publicacao_id = p.id
                LEFT JOIN curso cu ON cu.id = m.curso_id
                WHERE p.status = 'PUBLICADO' AND p.busca @@ consulta.q
            ) resultados
            ORDER BY relevancia DESC, data DESC NULLS FIRST
            LIMIT :limite
            """;

    private static final String OPCOES_DO_TRECHO = "StartSel=«, StopSel=», MaxWords=28, MinWords=10, MaxFragments=1";

    private final JdbcClient jdbc;

    BuscaService(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    List<ResultadoDaBusca> buscar(String termo) {
        return jdbc.sql(SQL)
                .param("termo", termo)
                .param("opcoes", OPCOES_DO_TRECHO)
                .param("limite", LIMITE)
                .query(ResultadoDaBusca.class)
                .list();
    }
}
