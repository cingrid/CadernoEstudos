package br.com.ingridmunhoz.caderno.publicacao;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "publicacao")
public class Publicacao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private Tipo tipo;

    @Enumerated(EnumType.STRING)
    private Status status;

    private String titulo;
    private String slug;
    private String resumo;
    private String conteudo;

    @Column(name = "criado_em", insertable = false, updatable = false)
    private Instant criadoEm;

    @Column(name = "atualizado_em", insertable = false, updatable = false)
    private Instant atualizadoEm;

    @Column(name = "publicado_em")
    private Instant publicadoEm;

    protected Publicacao() {
        // exigido pelo JPA
    }

    public Long getId() { return id; }
    public Tipo getTipo() { return tipo; }
    public Status getStatus() { return status; }
    public String getTitulo() { return titulo; }
    public String getSlug() { return slug; }
    public String getResumo() { return resumo; }
    public String getConteudo() { return conteudo; }
    public Instant getCriadoEm() { return criadoEm; }
    public Instant getAtualizadoEm() { return atualizadoEm; }
    public Instant getPublicadoEm() { return publicadoEm; }
}
