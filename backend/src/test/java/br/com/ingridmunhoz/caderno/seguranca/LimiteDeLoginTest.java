package br.com.ingridmunhoz.caderno.seguranca;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneId;
import java.time.ZoneOffset;
import org.junit.jupiter.api.Test;

class LimiteDeLoginTest {

    /** Relógio que o teste avança à mão. */
    static class RelogioDeTeste extends Clock {
        Instant agora = Instant.parse("2026-12-03T12:00:00Z");
        void avancar(Duration tempo) { agora = agora.plus(tempo); }
        @Override public Instant instant() { return agora; }
        @Override public ZoneId getZone() { return ZoneOffset.UTC; }
        @Override public Clock withZone(ZoneId zona) { return this; }
    }

    final RelogioDeTeste relogio = new RelogioDeTeste();
    final LimiteDeLogin limite = new LimiteDeLogin(relogio);

    @Test
    void bloqueiaNaQuintaFalhaELiberaDepoisDaJanela() {
        for (int i = 0; i < 4; i++) {
            limite.registrarFalha("1.1.1.1");
        }
        assertTrue(limite.bloqueio("1.1.1.1").isEmpty(), "4 falhas ainda não bloqueiam");

        limite.registrarFalha("1.1.1.1");
        assertEquals(Duration.ofMinutes(15), limite.bloqueio("1.1.1.1").orElseThrow());

        relogio.avancar(Duration.ofMinutes(10));
        assertEquals(Duration.ofMinutes(5), limite.bloqueio("1.1.1.1").orElseThrow());

        relogio.avancar(Duration.ofMinutes(5));
        assertTrue(limite.bloqueio("1.1.1.1").isEmpty(), "a janela acabou");
    }

    @Test
    void contaCadaIpSeparadoEZeraNoAcerto() {
        for (int i = 0; i < 5; i++) {
            limite.registrarFalha("1.1.1.1");
        }
        assertTrue(limite.bloqueio("2.2.2.2").isEmpty(), "outro IP não é afetado");

        for (int i = 0; i < 4; i++) {
            limite.registrarFalha("3.3.3.3");
        }
        limite.registrarSucesso("3.3.3.3");
        limite.registrarFalha("3.3.3.3");
        assertTrue(limite.bloqueio("3.3.3.3").isEmpty(), "o acerto zerou a contagem");
    }
}
