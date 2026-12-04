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
    private String capa;

    @Convert(converter = ExerciciosConverter.class)
    private Exercicios exercicios;

    @Column(name = "criado_em", updatable = false)
    private Instant criadoEm;

    @Column(name = "atualizado_em")
    private Instant atualizadoEm;

    @Column(name = "publicado_em")
    private Instant publicadoEm;

    protected Publicacao() {
        // exigido pelo JPA
    }

    Publicacao(PublicacaoForm dados) {
        atualizar(dados);
    }

    void atualizar(PublicacaoForm dados) {
        this.tipo = dados.tipo();
        this.titulo = dados.titulo();
        this.slug = dados.slug();
        this.resumo = dados.resumo();
        this.conteudo = dados.conteudo();
        this.capa = dados.capa();
        // Exercícios só existem em aulas; um JSON vazio é o mesmo que nenhum.
        var ex = dados.exercicios();
        this.exercicios = dados.tipo() == Tipo.AULA && ex != null && !ex.vazio() ? ex : null;
        this.status = dados.status();
        if (status == Status.PUBLICADO && publicadoEm == null) {
            publicadoEm = Instant.now();
        }
    }

    @PrePersist
    void antesDeInserir() {
        criadoEm = Instant.now();
        atualizadoEm = criadoEm;
    }

    @PreUpdate
    void antesDeAtualizar() {
        atualizadoEm = Instant.now();
    }

    public Long getId() { return id; }
    public Tipo getTipo() { return tipo; }
    public Status getStatus() { return status; }
    public String getTitulo() { return titulo; }
    public String getSlug() { return slug; }
    public String getResumo() { return resumo; }
    public String getConteudo() { return conteudo; }
    public String getCapa() { return capa; }
    public Exercicios getExercicios() { return exercicios; }
    public Instant getCriadoEm() { return criadoEm; }
    public Instant getAtualizadoEm() { return atualizadoEm; }
    public Instant getPublicadoEm() { return publicadoEm; }
}
