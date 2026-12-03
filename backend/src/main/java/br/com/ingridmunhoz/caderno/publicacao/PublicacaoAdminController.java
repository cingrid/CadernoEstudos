package br.com.ingridmunhoz.caderno.publicacao;

import br.com.ingridmunhoz.caderno.comum.Pagina;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import java.net.URI;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/publicacoes")
class PublicacaoAdminController {

    private static final Sort EDITADAS_POR_ULTIMO_PRIMEIRO = Sort.by(Sort.Direction.DESC, "atualizadoEm", "id");

    private final PublicacaoService service;

    PublicacaoAdminController(PublicacaoService service) {
        this.service = service;
    }

    @GetMapping
    Pagina<PublicacaoAdminResumo> listar(
            @RequestParam(required = false) Tipo tipo,
            @RequestParam(required = false) Status status,
            @RequestParam(defaultValue = "0") @Min(0) int pagina,
            @RequestParam(defaultValue = "20") @Min(1) @Max(50) int tamanho) {
        var pedido = PageRequest.of(pagina, tamanho, EDITADAS_POR_ULTIMO_PRIMEIRO);
        return Pagina.de(service.listar(tipo, status, pedido).map(PublicacaoAdminResumo::de));
    }

    @GetMapping("/{id}")
    PublicacaoAdmin buscar(@PathVariable Long id) {
        return PublicacaoAdmin.de(service.buscar(id));
    }

    @PostMapping
    ResponseEntity<PublicacaoAdmin> criar(@Valid @RequestBody PublicacaoForm dados) {
        var criada = service.criar(dados);
        return ResponseEntity.created(URI.create("/api/admin/publicacoes/" + criada.getId()))
                .body(PublicacaoAdmin.de(criada));
    }

    @PutMapping("/{id}")
    PublicacaoAdmin atualizar(@PathVariable Long id, @Valid @RequestBody PublicacaoForm dados) {
        return PublicacaoAdmin.de(service.atualizar(id, dados));
    }

    @DeleteMapping("/{id}")
    ResponseEntity<Void> excluir(@PathVariable Long id) {
        service.excluir(id);
        return ResponseEntity.noContent().build();
    }
}
