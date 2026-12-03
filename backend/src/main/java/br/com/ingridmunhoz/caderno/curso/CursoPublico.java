package br.com.ingridmunhoz.caderno.curso;

import java.util.List;

public record CursoPublico(
        String slug,
        String titulo,
        String stack,
        String resumo,
        String sobre,
        String capa,
        List<ModuloPublico> modulos) {

    static CursoPublico de(Curso c) {
        return new CursoPublico(c.getSlug(), c.getTitulo(), c.getStack(), c.getResumo(), c.getSobre(), c.getCapa(),
                c.getModulos().stream().map(ModuloPublico::de).toList());
    }
}
