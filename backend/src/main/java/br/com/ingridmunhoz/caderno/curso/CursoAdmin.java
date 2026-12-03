package br.com.ingridmunhoz.caderno.curso;

import br.com.ingridmunhoz.caderno.publicacao.Status;
import java.util.List;

public record CursoAdmin(
        Long id,
        String slug,
        String titulo,
        String stack,
        String chamada,
        String resumo,
        String sobre,
        String capa,
        List<ModuloAdmin> modulos) {

    public record ModuloAdmin(
            int numero,
            String titulo,
            String descricao,
            String duracao,
            String cor,
            Long publicacaoId,
            String publicacaoTitulo,
            Status publicacaoStatus) {

        static ModuloAdmin de(Modulo m) {
            var aula = m.getPublicacao();
            return new ModuloAdmin(m.getNumero(), m.getTitulo(), m.getDescricao(), m.getDuracao(), m.getCor(),
                    aula == null ? null : aula.getId(),
                    aula == null ? null : aula.getTitulo(),
                    aula == null ? null : aula.getStatus());
        }
    }

    static CursoAdmin de(Curso c) {
        return new CursoAdmin(c.getId(), c.getSlug(), c.getTitulo(), c.getStack(), c.getChamada(), c.getResumo(),
                c.getSobre(), c.getCapa(), c.getModulos().stream().map(ModuloAdmin::de).toList());
    }
}
