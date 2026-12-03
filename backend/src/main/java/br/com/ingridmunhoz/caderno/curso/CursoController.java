package br.com.ingridmunhoz.caderno.curso;

import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cursos")
class CursoController {

    private final CursoService service;

    CursoController(CursoService service) {
        this.service = service;
    }

    @GetMapping
    List<CursoResumo> listar() {
        return service.listar();
    }

    @GetMapping("/{slug}")
    ResponseEntity<CursoPublico> buscar(@PathVariable String slug) {
        return ResponseEntity.of(service.buscarPublico(slug));
    }

    @GetMapping("/{slug}/modulos/{numero}")
    ResponseEntity<AulaPublica> aula(@PathVariable String slug, @PathVariable int numero) {
        return ResponseEntity.of(service.buscarAula(slug, numero));
    }
}
