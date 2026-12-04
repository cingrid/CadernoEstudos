package br.com.ingridmunhoz.caderno.publicacao;

import jakarta.validation.Valid;
import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

/** Os exercícios de uma aula: perguntas de múltipla escolha e cartões de memorização. */
public record Exercicios(
        @Size(max = 100) List<@Valid @NotNull Pergunta> quiz,
        @Size(max = 300) List<@Valid @NotNull Flashcard> flashcards) {

    public Exercicios {
        quiz = quiz == null ? List.of() : List.copyOf(quiz);
        flashcards = flashcards == null ? List.of() : List.copyOf(flashcards);
    }

    boolean vazio() {
        return quiz.isEmpty() && flashcards.isEmpty();
    }

    /** certa é a posição da opção correta, contando do zero. */
    public record Pergunta(
            @NotBlank @Size(max = 1000) String pergunta,
            @NotNull @Size(min = 2, max = 8) List<@NotBlank @Size(max = 500) String> opcoes,
            @NotNull @Min(0) Integer certa,
            @Size(max = 1000) String explicacao,
            @Size(max = 1000) String dica) {

        @AssertTrue(message = "certa precisa apontar para uma das opções (0 é a primeira)")
        boolean isCertaEntreAsOpcoes() {
            return certa == null || opcoes == null || certa < opcoes.size();
        }
    }

    public record Flashcard(@NotBlank @Size(max = 500) String frente, @NotBlank @Size(max = 2000) String verso) {
    }
}
