package br.com.ingridmunhoz.caderno.publicacao;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PublicacaoRepository extends JpaRepository<Publicacao, Long> {

    List<Publicacao> findByStatusOrderByPublicadoEmDesc(Status status);

    Optional<Publicacao> findBySlugAndStatus(String slug, Status status);
}
