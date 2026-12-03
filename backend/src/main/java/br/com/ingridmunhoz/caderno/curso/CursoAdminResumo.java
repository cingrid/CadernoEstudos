package br.com.ingridmunhoz.caderno.curso;

public record CursoAdminResumo(Long id, String slug, String titulo, int totalModulos, long modulosDisponiveis) {

    static CursoAdminResumo de(Curso c) {
        return new CursoAdminResumo(c.getId(), c.getSlug(), c.getTitulo(), c.getModulos().size(),
                c.getModulos().stream().filter(Modulo::disponivel).count());
    }
}
