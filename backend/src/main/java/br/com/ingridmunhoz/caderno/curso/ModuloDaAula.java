package br.com.ingridmunhoz.caderno.curso;

/** Em qual curso e módulo uma aula está. */
public record ModuloDaAula(Long cursoId, String cursoSlug, String cursoTitulo, int numero, String moduloTitulo) {

    static ModuloDaAula de(Modulo m) {
        var c = m.getCurso();
        return new ModuloDaAula(c.getId(), c.getSlug(), c.getTitulo(), m.getNumero(), m.getTitulo());
    }
}
