package br.com.ingridmunhoz.caderno.curso;

public record CursoResumo(String slug, String titulo, String stack, String chamada, String capa,
        int totalModulos, long modulosDisponiveis) {

    static CursoResumo de(Curso c) {
        return new CursoResumo(c.getSlug(), c.getTitulo(), c.getStack(), c.getChamada(), c.getCapa(),
                c.getModulos().size(), c.getModulos().stream().filter(Modulo::disponivel).count());
    }
}
