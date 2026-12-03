package br.com.ingridmunhoz.caderno.site;

import jakarta.persistence.Embeddable;

/** Uma etapa da pós (ex.: a tag etapa-1 no Git). Não tem id: vive dentro da pós. */
@Embeddable
public class Etapa {

    private String tag;
    private String descricao;

    protected Etapa() {
        // exigido pelo JPA
    }

    Etapa(String tag, String descricao) {
        this.tag = tag;
        this.descricao = descricao;
    }

    public String getTag() { return tag; }
    public String getDescricao() { return descricao; }
}
