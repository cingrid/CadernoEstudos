package br.com.ingridmunhoz.caderno.curso;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/cursos")
class CursoAdminController {

    private final CursoService service;

    CursoAdminController(CursoService service) {
        this.service = service;
    }

    @GetMapping
    List<CursoAdminResumo> listar() {
        return service.listarAdmin();
    }

    @GetMapping("/{id}")
    CursoAdmin buscar(@PathVariable Long id) {
        return service.buscarAdmin(id);
    }

    @PostMapping
    ResponseEntity<CursoAdmin> criar(@Valid @RequestBody CursoForm dados) {
        var criado = service.criar(dados);
        return ResponseEntity.created(URI.create("/api/admin/cursos/" + criado.id())).body(criado);
    }

    @PutMapping("/{id}")
    CursoAdmin atualizar(@PathVariable Long id, @Valid @RequestBody CursoForm dados) {
        return service.atualizar(id, dados);
    }
}
