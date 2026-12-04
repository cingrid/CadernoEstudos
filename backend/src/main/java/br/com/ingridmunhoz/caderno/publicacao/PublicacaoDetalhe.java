package br.com.ingridmunhoz.caderno.publicacao;

import java.time.Instant;

public record PublicacaoDetalhe(
        Tipo tipo,
        String titulo,
        String slug,
        String resumo,
        String conteudo,
        Instant publicadoEm,
        Instant atualizadoEm,
        String capa,
        Exercicios exercicios) {

    static PublicacaoDetalhe de(Publicacao p) {
        return new PublicacaoDetalhe(
                p.getTipo(),
                p.getTitulo(),
                p.getSlug(),
                p.getResumo(),
                p.getConteudo(),
                p.getPublicadoEm(),
                p.getAtualizadoEm(),
                p.getCapa(),
                p.getExercicios());
    }
}
