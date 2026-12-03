package br.com.ingridmunhoz.caderno.publicacao;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
class PublicacaoService {

    private final PublicacaoRepository repository;

    PublicacaoService(PublicacaoRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    Page<Publicacao> listar(Tipo tipo, Status status, Pageable pedido) {
        if (tipo == null) {
            return status == null ? repository.findAll(pedido) : repository.findByStatus(status, pedido);
        }
        return status == null ? repository.findByTipo(tipo, pedido) : repository.findByTipoAndStatus(tipo, status, pedido);
    }

    @Transactional(readOnly = true)
    Publicacao buscar(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "publicação não encontrada"));
    }

    @Transactional
    Publicacao criar(PublicacaoForm dados) {
        if (repository.existsBySlug(dados.slug())) {
            throw slugEmUso();
        }
        return repository.save(new Publicacao(dados));
    }

    @Transactional
    Publicacao atualizar(Long id, PublicacaoForm dados) {
        var publicacao = buscar(id);
        if (repository.existsBySlugAndIdNot(dados.slug(), id)) {
            throw slugEmUso();
        }
        publicacao.atualizar(dados);
        return publicacao;
    }

    @Transactional
    void excluir(Long id) {
        repository.delete(buscar(id));
    }

    private static ResponseStatusException slugEmUso() {
        return new ResponseStatusException(HttpStatus.CONFLICT, "slug já está em uso");
    }
}
