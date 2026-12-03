package br.com.ingridmunhoz.caderno.curso;

import br.com.ingridmunhoz.caderno.publicacao.Publicacao;
import br.com.ingridmunhoz.caderno.publicacao.Status;
import br.com.ingridmunhoz.caderno.publicacao.Tipo;
import jakarta.persistence.*;

@Entity
@Table(name = "modulo")
public class Modulo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "curso_id")
    private Curso curso;

    private int numero;
    private String titulo;
    private String descricao;
    private String duracao;
    private String cor;

    // A aula do módulo é uma publicação comum (tipo AULA), escrita no editor do painel.
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "publicacao_id")
    private Publicacao publicacao;

    protected Modulo() {
        // exigido pelo JPA
    }

    Modulo(Curso curso, int numero) {
        this.curso = curso;
        this.numero = numero;
    }

    void atualizar(ModuloForm dados, Publicacao aula) {
        this.titulo = dados.titulo();
        this.descricao = dados.descricao();
        this.duracao = dados.duracao();
        this.cor = dados.cor();
        this.publicacao = aula;
    }

    void ligarAula(Publicacao aula) {
        this.publicacao = aula;
    }

    void soltarAula() {
        this.publicacao = null;
    }

    /** Só aparece como "Disponível" no site quando a aula ligada está publicada. */
    boolean disponivel() {
        return publicacao != null && publicacao.getStatus() == Status.PUBLICADO && publicacao.getTipo() == Tipo.AULA;
    }

    public Curso getCurso() { return curso; }
    public int getNumero() { return numero; }
    public String getTitulo() { return titulo; }
    public String getDescricao() { return descricao; }
    public String getDuracao() { return duracao; }
    public String getCor() { return cor; }
    public Publicacao getPublicacao() { return publicacao; }
}
