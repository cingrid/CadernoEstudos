package br.com.ingridmunhoz.caderno.publicacao;

import br.com.ingridmunhoz.caderno.comum.Pagina;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/publicacoes")
class PublicacaoController {

    private static final Sort MAIS_RECENTES_PRIMEIRO = Sort.by(Sort.Direction.DESC, "publicadoEm", "id");

    private final PublicacaoRepository repository;

    PublicacaoController(PublicacaoRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    Pagina<PublicacaoResumo> listar(
            @RequestParam(defaultValue = "0") @Min(0) int pagina,
            @RequestParam(defaultValue = "10") @Min(1) @Max(50) int tamanho) {
        var pedido = PageRequest.of(pagina, tamanho, MAIS_RECENTES_PRIMEIRO);
        return Pagina.de(repository.findByStatus(Status.PUBLICADO, pedido)
                .map(PublicacaoResumo::de));
    }

    @GetMapping("/{slug}")
    ResponseEntity<PublicacaoDetalhe> buscar(@PathVariable String slug) {
        return ResponseEntity.of(
                repository.findBySlugAndStatus(slug, Status.PUBLICADO)
                        .map(PublicacaoDetalhe::de));
    }
}
