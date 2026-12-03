package br.com.ingridmunhoz.caderno.publicacao;

import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/publicacoes")
class PublicacaoController {

    private final PublicacaoRepository repository;

    PublicacaoController(PublicacaoRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    List<PublicacaoResumo> listar() {
        return repository.findByStatusOrderByPublicadoEmDesc(Status.PUBLICADO)
                .stream()
                .map(PublicacaoResumo::de)
                .toList();
    }

    @GetMapping("/{slug}")
    ResponseEntity<PublicacaoDetalhe> buscar(@PathVariable String slug) {
        return ResponseEntity.of(
                repository.findBySlugAndStatus(slug, Status.PUBLICADO)
                        .map(PublicacaoDetalhe::de));
    }
}
