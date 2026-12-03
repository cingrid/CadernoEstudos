package br.com.ingridmunhoz.caderno.curso;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ModuloRepository extends JpaRepository<Modulo, Long> {

    Optional<Modulo> findByPublicacaoId(Long publicacaoId);

    Optional<Modulo> findByCursoIdAndNumero(Long cursoId, int numero);

    boolean existsByPublicacaoId(Long publicacaoId);

    boolean existsByPublicacaoIdAndCursoIdNot(Long publicacaoId, Long cursoId);
}
