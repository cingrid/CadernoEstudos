package br.com.ingridmunhoz.caderno.seguranca;

import jakarta.servlet.http.HttpServletRequest;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.stereotype.Component;

/**
 * Depois de 5 senhas erradas do mesmo IP em 15 minutos, recusa novas tentativas desse IP
 * até a janela acabar. Fica em memória: cada instância do servidor conta separadamente.
 */
@Component
class LimiteDeLogin {

    static final int MAXIMO_DE_FALHAS = 5;
    static final Duration JANELA = Duration.ofMinutes(15);
    private static final int LIMPAR_ACIMA_DE = 10_000;

    private record Falhas(int quantidade, Instant inicio) {}

    private final Map<String, Falhas> porIp = new ConcurrentHashMap<>();
    private final Clock relogio;

    LimiteDeLogin() {
        this(Clock.systemUTC());
    }

    LimiteDeLogin(Clock relogio) {
        this.relogio = relogio;
    }

    /** Quanto tempo falta para o IP poder tentar de novo, se estiver bloqueado. */
    Optional<Duration> bloqueio(String ip) {
        var falhas = porIp.get(ip);
        if (falhas == null || venceu(falhas)) {
            return Optional.empty();
        }
        if (falhas.quantidade() < MAXIMO_DE_FALHAS) {
            return Optional.empty();
        }
        return Optional.of(Duration.between(relogio.instant(), falhas.inicio().plus(JANELA)));
    }

    void registrarFalha(String ip) {
        if (porIp.size() > LIMPAR_ACIMA_DE) {
            porIp.values().removeIf(this::venceu);
        }
        var agora = new Falhas(1, relogio.instant());
        porIp.merge(ip, agora, (antiga, nova) ->
                venceu(antiga) ? nova : new Falhas(antiga.quantidade() + 1, antiga.inicio()));
    }

    void registrarSucesso(String ip) {
        porIp.remove(ip);
    }

    /** No Vercel o IP real vem no cabeçalho x-vercel-forwarded-for, que o próprio Vercel preenche. */
    static String ipDe(HttpServletRequest requisicao) {
        var doVercel = requisicao.getHeader("x-vercel-forwarded-for");
        if (doVercel != null && !doVercel.isBlank()) {
            return doVercel.split(",")[0].trim();
        }
        return requisicao.getRemoteAddr();
    }

    private boolean venceu(Falhas falhas) {
        return !relogio.instant().isBefore(falhas.inicio().plus(JANELA));
    }
}
