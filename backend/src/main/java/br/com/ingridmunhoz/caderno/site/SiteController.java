package br.com.ingridmunhoz.caderno.site;

import br.com.ingridmunhoz.caderno.site.SiteForms.CertificacaoForm;
import br.com.ingridmunhoz.caderno.site.SiteForms.PosForm;
import br.com.ingridmunhoz.caderno.site.SiteForms.ProjetoForm;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
class SiteController {

    private final SiteService service;

    SiteController(SiteService service) {
        this.service = service;
    }

    /** Público: pós, projetos e certificações da página inicial. */
    @GetMapping("/api/site")
    ConteudoDoSite conteudo() {
        return service.conteudo();
    }

    // Painel: cada lista é salva inteira, na ordem em que chega.

    @PutMapping("/api/admin/site/pos")
    ConteudoDoSite salvarPos(@RequestBody @NotNull @Size(max = 20) List<@Valid @NotNull PosForm> dados) {
        return service.salvarPos(dados);
    }

    @PutMapping("/api/admin/site/projetos")
    ConteudoDoSite salvarProjetos(@RequestBody @NotNull @Size(max = 100) List<@Valid @NotNull ProjetoForm> dados) {
        return service.salvarProjetos(dados);
    }

    @PutMapping("/api/admin/site/certificacoes")
    ConteudoDoSite salvarCertificacoes(@RequestBody @NotNull @Size(max = 100) List<@Valid @NotNull CertificacaoForm> dados) {
        return service.salvarCertificacoes(dados);
    }
}
