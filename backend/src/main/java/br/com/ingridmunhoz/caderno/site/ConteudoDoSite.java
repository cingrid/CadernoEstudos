package br.com.ingridmunhoz.caderno.site;

import java.util.List;

/** Tudo que a página inicial precisa além de cursos e publicações, numa resposta só. */
public record ConteudoDoSite(List<PosDto> pos, List<ProjetoDto> projetos, List<CertificacaoDto> certificacoes) {

    public record PosDto(String titulo, String instituicao, String previsao, String situacao, String descricao,
                         List<EtapaDto> etapas) {
        static PosDto de(Pos p) {
            return new PosDto(p.getTitulo(), p.getInstituicao(), p.getPrevisao(), p.getSituacao(), p.getDescricao(),
                    p.getEtapas().stream().map(e -> new EtapaDto(e.getTag(), e.getDescricao())).toList());
        }
    }

    public record EtapaDto(String tag, String descricao) {
    }

    public record ProjetoDto(String nome, String descricao, String stack, String link) {
        static ProjetoDto de(Projeto p) {
            return new ProjetoDto(p.getNome(), p.getDescricao(), p.getStack(), p.getLink());
        }
    }

    public record CertificacaoDto(String nome, String codigo, String cor, boolean concluida) {
        static CertificacaoDto de(Certificacao c) {
            return new CertificacaoDto(c.getNome(), c.getCodigo(), c.getCor(), c.isConcluida());
        }
    }
}
