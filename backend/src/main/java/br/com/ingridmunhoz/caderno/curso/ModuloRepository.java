package br.com.ingridmunhoz.caderno.curso;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ModuloRepository extends JpaRepository<Modulo, Long> {

    boolean existsByPublicacaoId(Long publicacaoId);

    boolean existsByPublicacaoIdAndCursoIdNot(Long publicacaoId, Long cursoId);
}
