package br.com.ingridmunhoz.caderno.publicacao;

import java.time.Instant;

public record PublicacaoAdminResumo(
        Long id,
        Tipo tipo,
        Status status,
        String titulo,
        String slug,
        Instant atualizadoEm,
        Instant publicadoEm,
        String capa) {

    static PublicacaoAdminResumo de(Publicacao p) {
        return new PublicacaoAdminResumo(p.getId(), p.getTipo(), p.getStatus(), p.getTitulo(), p.getSlug(),
                p.getAtualizadoEm(), p.getPublicadoEm(), p.getCapa());
    }
}
