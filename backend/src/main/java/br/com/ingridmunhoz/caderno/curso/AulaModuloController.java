package br.com.ingridmunhoz.caderno.curso;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/** O editor da aula escolhe o curso e o módulo dela. */
@RestController
@RequestMapping("/api/admin/aulas/{publicacaoId}/modulo")
class AulaModuloController {

    record Destino(@NotNull Long cursoId, @NotNull @Min(1) Integer numero) {
    }

    private final CursoService service;

    AulaModuloController(CursoService service) {
        this.service = service;
    }

    /** 200 com o módulo, ou 204 quando a aula ainda não está em nenhum. */
    @GetMapping
    ResponseEntity<ModuloDaAula> buscar(@PathVariable Long publicacaoId) {
        return service.moduloDaAula(publicacaoId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.noContent().build());
    }

    @PutMapping
    ModuloDaAula ligar(@PathVariable Long publicacaoId, @Valid @RequestBody Destino destino) {
        return service.ligarAula(publicacaoId, destino.cursoId(), destino.numero());
    }

    @DeleteMapping
    ResponseEntity<Void> soltar(@PathVariable Long publicacaoId) {
        service.soltarAula(publicacaoId);
        return ResponseEntity.noContent().build();
    }
}
