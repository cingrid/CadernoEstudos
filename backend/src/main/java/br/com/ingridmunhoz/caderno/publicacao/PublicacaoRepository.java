package br.com.ingridmunhoz.caderno.publicacao;

import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PublicacaoRepository extends JpaRepository<Publicacao, Long> {

    Page<Publicacao> findByStatus(Status status, Pageable pageable);

    Page<Publicacao> findByTipo(Tipo tipo, Pageable pageable);

    Page<Publicacao> findByTipoAndStatus(Tipo tipo, Status status, Pageable pageable);

    Optional<Publicacao> findBySlugAndStatus(String slug, Status status);

    boolean existsBySlug(String slug);

    boolean existsBySlugAndIdNot(String slug, Long id);
}
