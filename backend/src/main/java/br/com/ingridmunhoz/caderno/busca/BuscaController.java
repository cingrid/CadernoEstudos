package br.com.ingridmunhoz.caderno.busca;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/busca")
class BuscaController {

    private final BuscaService service;

    BuscaController(BuscaService service) {
        this.service = service;
    }

    /** GET /api/busca?q=eventos: até 50 resultados, dos mais relevantes para os menos. */
    @GetMapping
    List<ResultadoDaBusca> buscar(@RequestParam @NotBlank @Size(max = 100) String q) {
        return service.buscar(q.strip());
    }
}
