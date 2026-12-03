package br.com.ingridmunhoz.caderno.curso;

/** O que o site mostra de cada módulo. Não diz qual publicação está ligada, para não vazar rascunhos. */
public record ModuloPublico(int numero, String titulo, String descricao, String duracao, String cor, boolean disponivel,
        String capa) {

    static ModuloPublico de(Modulo m) {
        return new ModuloPublico(m.getNumero(), m.getTitulo(), m.getDescricao(), m.getDuracao(), m.getCor(), m.disponivel(),
                m.disponivel() ? m.getPublicacao().getCapa() : null);
    }
}
