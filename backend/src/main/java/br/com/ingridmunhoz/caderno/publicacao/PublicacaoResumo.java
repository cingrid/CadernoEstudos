package br.com.ingridmunhoz.caderno.publicacao;

import java.time.Instant;

public record PublicacaoResumo(
        Tipo tipo,
        String titulo,
        String slug,
        String resumo,
        Instant publicadoEm) {

    static PublicacaoResumo de(Publicacao p) {
        return new PublicacaoResumo(
                p.getTipo(),
                p.getTitulo(),
                p.getSlug(),
                p.getResumo(),
                p.getPublicadoEm());
    }
}
