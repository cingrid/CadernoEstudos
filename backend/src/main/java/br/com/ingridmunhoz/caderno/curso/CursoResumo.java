package br.com.ingridmunhoz.caderno.curso;

public record CursoResumo(String slug, String titulo, String stack, String chamada, int totalModulos) {

    static CursoResumo de(Curso c) {
        return new CursoResumo(c.getSlug(), c.getTitulo(), c.getStack(), c.getChamada(), c.getModulos().size());
    }
}
