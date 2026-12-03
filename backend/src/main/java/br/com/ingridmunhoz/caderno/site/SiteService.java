package br.com.ingridmunhoz.caderno.site;

import java.util.List;
import java.util.function.BiFunction;
import java.util.stream.IntStream;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
class SiteService {

    private final PosRepository pos;
    private final ProjetoRepository projetos;
    private final CertificacaoRepository certificacoes;

    SiteService(PosRepository pos, ProjetoRepository projetos, CertificacaoRepository certificacoes) {
        this.pos = pos;
        this.projetos = projetos;
        this.certificacoes = certificacoes;
    }

    @Transactional(readOnly = true)
    ConteudoDoSite conteudo() {
        return new ConteudoDoSite(
                pos.findAllByOrderByOrdemAsc().stream().map(ConteudoDoSite.PosDto::de).toList(),
                projetos.findAllByOrderByOrdemAsc().stream().map(ConteudoDoSite.ProjetoDto::de).toList(),
                certificacoes.findAllByOrderByOrdemAsc().stream().map(ConteudoDoSite.CertificacaoDto::de).toList());
    }

    @Transactional
    ConteudoDoSite salvarPos(List<SiteForms.PosForm> dados) {
        substituir(pos, dados, Pos::new);
        return conteudo();
    }

    @Transactional
    ConteudoDoSite salvarProjetos(List<SiteForms.ProjetoForm> dados) {
        substituir(projetos, dados, Projeto::new);
        return conteudo();
    }

    @Transactional
    ConteudoDoSite salvarCertificacoes(List<SiteForms.CertificacaoForm> dados) {
        substituir(certificacoes, dados, Certificacao::new);
        return conteudo();
    }

    /**
     * Apaga a lista antiga e grava a nova, na mesma transação: se algo falhar, nada muda.
     * A posição de cada item na lista vira a "ordem" dele.
     */
    private static <E, F> void substituir(JpaRepository<E, Long> repositorio, List<F> dados, BiFunction<Integer, F, E> criar) {
        repositorio.deleteAllInBatch(); // as etapas da pós saem junto (ON DELETE CASCADE no banco)
        repositorio.saveAll(IntStream.range(0, dados.size()).mapToObj(i -> criar.apply(i, dados.get(i))).toList());
    }
}
