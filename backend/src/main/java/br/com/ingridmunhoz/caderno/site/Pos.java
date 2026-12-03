package br.com.ingridmunhoz.caderno.site;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "pos")
public class Pos {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int ordem;
    private String titulo;
    private String instituicao;
    private String previsao;
    private String situacao;
    private String descricao;

    // As etapas ficam na tabela pos_etapa; a coluna "ordem" guarda a posição de cada uma.
    @ElementCollection
    @CollectionTable(name = "pos_etapa", joinColumns = @JoinColumn(name = "pos_id"))
    @OrderColumn(name = "ordem")
    private List<Etapa> etapas = new ArrayList<>();

    protected Pos() {
        // exigido pelo JPA
    }

    Pos(int ordem, SiteForms.PosForm dados) {
        this.ordem = ordem;
        this.titulo = dados.titulo();
        this.instituicao = dados.instituicao();
        this.previsao = dados.previsao();
        this.situacao = dados.situacao();
        this.descricao = dados.descricao();
        dados.etapas().forEach(e -> etapas.add(new Etapa(e.tag(), e.descricao())));
    }

    public String getTitulo() { return titulo; }
    public String getInstituicao() { return instituicao; }
    public String getPrevisao() { return previsao; }
    public String getSituacao() { return situacao; }
    public String getDescricao() { return descricao; }
    public List<Etapa> getEtapas() { return etapas; }
}
