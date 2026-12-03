package br.com.ingridmunhoz.caderno.site;

import jakarta.persistence.*;

@Entity
@Table(name = "projeto")
public class Projeto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int ordem;
    private String nome;
    private String descricao;
    private String stack;
    private String link;

    protected Projeto() {
        // exigido pelo JPA
    }

    Projeto(int ordem, SiteForms.ProjetoForm dados) {
        this.ordem = ordem;
        this.nome = dados.nome();
        this.descricao = dados.descricao();
        this.stack = dados.stack();
        this.link = dados.link();
    }

    public String getNome() { return nome; }
    public String getDescricao() { return descricao; }
    public String getStack() { return stack; }
    public String getLink() { return link; }
}
