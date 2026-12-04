package br.com.ingridmunhoz.caderno.publicacao;

import java.time.Instant;

public record PublicacaoAdmin(
        Long id,
        Tipo tipo,
        Status status,
        String titulo,
        String slug,
        String resumo,
        String conteudo,
        Instant criadoEm,
        Instant atualizadoEm,
        Instant publicadoEm,
        String capa,
        Exercicios exercicios) {

    static PublicacaoAdmin de(Publicacao p) {
        return new PublicacaoAdmin(p.getId(), p.getTipo(), p.getStatus(), p.getTitulo(), p.getSlug(),
                p.getResumo(), p.getConteudo(), p.getCriadoEm(), p.getAtualizadoEm(), p.getPublicadoEm(), p.getCapa(), p.getExercicios());
    }
}
