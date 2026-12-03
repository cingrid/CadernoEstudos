package br.com.ingridmunhoz.caderno.site;

import java.util.List;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

interface PosRepository extends JpaRepository<Pos, Long> {

    @EntityGraph(attributePaths = "etapas")
    List<Pos> findAllByOrderByOrdemAsc();
}

interface ProjetoRepository extends JpaRepository<Projeto, Long> {

    List<Projeto> findAllByOrderByOrdemAsc();
}

interface CertificacaoRepository extends JpaRepository<Certificacao, Long> {

    List<Certificacao> findAllByOrderByOrdemAsc();
}
