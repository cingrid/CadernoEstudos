package br.com.ingridmunhoz.caderno.curso;

import java.util.Optional;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CursoRepository extends JpaRepository<Curso, Long> {

    // Traz os módulos e as aulas na mesma consulta, em vez de uma consulta por módulo.
    @EntityGraph(attributePaths = {"modulos", "modulos.publicacao"})
    Optional<Curso> findBySlug(String slug);

    boolean existsBySlug(String slug);

    boolean existsBySlugAndIdNot(String slug, Long id);
}
