package br.com.ingridmunhoz.caderno.comum;

import java.util.List;
import org.springframework.data.domain.Page;

public record Pagina<T>(
        List<T> itens,
        int pagina,
        int tamanho,
        long totalItens,
        int totalPaginas) {

    public static <T> Pagina<T> de(Page<T> page) {
        return new Pagina<>(
                page.getContent(),
                page.getNumber(),
                page.getSize(),
                page.getTotalElements(),
                page.getTotalPages());
    }
}
