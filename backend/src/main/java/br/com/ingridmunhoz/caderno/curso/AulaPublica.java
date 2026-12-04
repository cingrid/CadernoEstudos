package br.com.ingridmunhoz.caderno.curso;

import br.com.ingridmunhoz.caderno.publicacao.Exercicios;
import java.time.Instant;

/** Uma aula vista de dentro do curso: o módulo, o conteúdo da publicação e o próximo módulo. */
public record AulaPublica(
        String cursoSlug,
        String cursoTitulo,
        int totalModulos,
        int numero,
        String titulo,
        String duracao,
        String cor,
        String resumo,
        String conteudo,
        Instant atualizadoEm,
        String capa,
        Exercicios exercicios,
        ModuloPublico proximo) {

    static AulaPublica de(Curso c, Modulo m, Modulo proximo) {
        var aula = m.getPublicacao();
        return new AulaPublica(c.getSlug(), c.getTitulo(), c.getModulos().size(),
                m.getNumero(), m.getTitulo(), m.getDuracao(), m.getCor(),
                aula.getResumo(), aula.getConteudo(), aula.getAtualizadoEm(), aula.getCapa(), aula.getExercicios(),
                proximo == null ? null : ModuloPublico.de(proximo));
    }
}
