package br.com.ingridmunhoz.caderno.publicacao;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;
import tools.jackson.databind.json.JsonMapper;

/** Guarda os exercícios como texto JSON na coluna "exercicios" e lê de volta como record. */
@Converter
class ExerciciosConverter implements AttributeConverter<Exercicios, String> {

    private static final JsonMapper JSON = JsonMapper.builder().build();

    @Override
    public String convertToDatabaseColumn(Exercicios exercicios) {
        return exercicios == null ? null : JSON.writeValueAsString(exercicios);
    }

    @Override
    public Exercicios convertToEntityAttribute(String texto) {
        return texto == null ? null : JSON.readValue(texto, Exercicios.class);
    }
}
