package br.com.ingridmunhoz.caderno.curso;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "curso")
public class Curso {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String slug;
    private String titulo;
    private String stack;
    private String chamada;
    private String resumo;
    private String sobre;
    private String capa;

    @Column(name = "criado_em", updatable = false)
    private Instant criadoEm;

    @Column(name = "atualizado_em")
    private Instant atualizadoEm;

    // O curso é dono dos módulos: salvar o curso salva os módulos, e tirar um da lista apaga a linha.
    @OneToMany(mappedBy = "curso", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("numero")
    private List<Modulo> modulos = new ArrayList<>();

    protected Curso() {
        // exigido pelo JPA
    }

    Curso(CursoForm dados) {
        atualizarDados(dados);
    }

    void atualizarDados(CursoForm dados) {
        this.slug = dados.slug();
        this.titulo = dados.titulo();
        this.stack = dados.stack();
        this.chamada = dados.chamada();
        this.resumo = dados.resumo();
        this.sobre = dados.sobre();
        this.capa = dados.capa();
        this.atualizadoEm = Instant.now();
    }

    @PrePersist
    void antesDeInserir() {
        criadoEm = Instant.now();
        atualizadoEm = criadoEm;
    }

    public Long getId() { return id; }
    public String getSlug() { return slug; }
    public String getTitulo() { return titulo; }
    public String getStack() { return stack; }
    public String getChamada() { return chamada; }
    public String getResumo() { return resumo; }
    public String getSobre() { return sobre; }
    public String getCapa() { return capa; }
    public List<Modulo> getModulos() { return modulos; }
}
