package br.com.ingridmunhoz.caderno.site;

import jakarta.persistence.*;

@Entity
@Table(name = "certificacao")
public class Certificacao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int ordem;
    private String nome;
    private String codigo;
    private String cor;
    private boolean concluida;

    protected Certificacao() {
        // exigido pelo JPA
    }

    Certificacao(int ordem, SiteForms.CertificacaoForm dados) {
        this.ordem = ordem;
        this.nome = dados.nome();
        this.codigo = dados.codigo();
        this.cor = dados.cor();
        this.concluida = dados.concluida();
    }

    public String getNome() { return nome; }
    public String getCodigo() { return codigo; }
    public String getCor() { return cor; }
    public boolean isConcluida() { return concluida; }
}
