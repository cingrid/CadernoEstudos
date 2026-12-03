package br.com.ingridmunhoz.caderno.curso;

import br.com.ingridmunhoz.caderno.publicacao.Publicacao;
import br.com.ingridmunhoz.caderno.publicacao.PublicacaoRepository;
import br.com.ingridmunhoz.caderno.publicacao.Tipo;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
class CursoService {

    private static final Sort POR_TITULO = Sort.by("titulo");

    private final CursoRepository cursos;
    private final ModuloRepository modulos;
    private final PublicacaoRepository publicacoes;

    CursoService(CursoRepository cursos, ModuloRepository modulos, PublicacaoRepository publicacoes) {
        this.cursos = cursos;
        this.modulos = modulos;
        this.publicacoes = publicacoes;
    }

    // ---- site público ----

    @Transactional(readOnly = true)
    List<CursoResumo> listar() {
        return cursos.findAll(POR_TITULO).stream().map(CursoResumo::de).toList();
    }

    @Transactional(readOnly = true)
    Optional<CursoPublico> buscarPublico(String slug) {
        return cursos.findBySlug(slug).map(CursoPublico::de);
    }

    /** Vazio quando o módulo não existe ou a aula dele ainda não foi publicada: o site responde 404. */
    @Transactional(readOnly = true)
    Optional<AulaPublica> buscarAula(String slug, int numero) {
        return cursos.findBySlug(slug).flatMap(curso -> {
            var lista = curso.getModulos();
            if (numero < 1 || numero > lista.size() || !lista.get(numero - 1).disponivel()) {
                return Optional.empty();
            }
            var proximo = numero < lista.size() ? lista.get(numero) : null;
            return Optional.of(AulaPublica.de(curso, lista.get(numero - 1), proximo));
        });
    }

    // ---- painel ----

    @Transactional(readOnly = true)
    List<CursoAdminResumo> listarAdmin() {
        return cursos.findAll(POR_TITULO).stream().map(CursoAdminResumo::de).toList();
    }

    @Transactional(readOnly = true)
    CursoAdmin buscarAdmin(Long id) {
        return CursoAdmin.de(buscar(id));
    }

    @Transactional
    CursoAdmin criar(CursoForm dados) {
        if (cursos.existsBySlug(dados.slug())) {
            throw slugEmUso();
        }
        var aulas = carregarAulas(null, dados.modulos());
        var curso = cursos.save(new Curso(dados));
        sincronizarModulos(curso, dados.modulos(), aulas);
        return CursoAdmin.de(curso);
    }

    @Transactional
    CursoAdmin atualizar(Long id, CursoForm dados) {
        var curso = buscar(id);
        if (cursos.existsBySlugAndIdNot(dados.slug(), id)) {
            throw slugEmUso();
        }
        var aulas = carregarAulas(id, dados.modulos());
        curso.atualizarDados(dados);
        sincronizarModulos(curso, dados.modulos(), aulas);
        return CursoAdmin.de(curso);
    }

    /**
     * A posição na lista vira o número do módulo. Os módulos que já existem são atualizados no lugar,
     * os que sobram são apagados e os que faltam são criados.
     */
    private void sincronizarModulos(Curso curso, List<ModuloForm> dados, List<Publicacao> aulas) {
        var lista = curso.getModulos();
        // Primeiro solta todas as aulas e grava. Sem isso, trocar a aula do Módulo 2 para o 3
        // esbarraria no UNIQUE de publicacao_id no meio da atualização.
        lista.forEach(Modulo::soltarAula);
        cursos.flush();

        while (lista.size() > dados.size()) {
            lista.removeLast();
        }
        for (int i = 0; i < dados.size(); i++) {
            if (i == lista.size()) {
                lista.add(new Modulo(curso, i + 1));
            }
            lista.get(i).atualizar(dados.get(i), aulas.get(i));
        }
    }

    /** Confere as aulas escolhidas: precisam existir, ser do tipo Aula e não estar em dois módulos. */
    private List<Publicacao> carregarAulas(Long cursoId, List<ModuloForm> dados) {
        var vistas = new HashSet<Long>();
        var aulas = new ArrayList<Publicacao>();
        for (var modulo : dados) {
            var id = modulo.publicacaoId();
            if (id == null) {
                aulas.add(null);
                continue;
            }
            var aula = publicacoes.findById(id)
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "aula " + id + " não existe"));
            if (aula.getTipo() != Tipo.AULA) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "“" + aula.getTitulo() + "” não é do tipo Aula");
            }
            if (!vistas.add(id)) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "“" + aula.getTitulo() + "” está em dois módulos");
            }
            var emOutroCurso = cursoId == null ? modulos.existsByPublicacaoId(id) : modulos.existsByPublicacaoIdAndCursoIdNot(id, cursoId);
            if (emOutroCurso) {
                throw new ResponseStatusException(HttpStatus.CONFLICT, "“" + aula.getTitulo() + "” já está em outro curso");
            }
            aulas.add(aula);
        }
        return aulas;
    }

    // ---- aula ↔ módulo, a partir do editor da aula ----

    @Transactional(readOnly = true)
    Optional<ModuloDaAula> moduloDaAula(Long publicacaoId) {
        return modulos.findByPublicacaoId(publicacaoId).map(ModuloDaAula::de);
    }

    @Transactional
    ModuloDaAula ligarAula(Long publicacaoId, Long cursoId, int numero) {
        var aula = publicacoes.findById(publicacaoId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "publicação não encontrada"));
        if (aula.getTipo() != Tipo.AULA) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "só publicações do tipo Aula entram num módulo");
        }
        var destino = modulos.findByCursoIdAndNumero(cursoId, numero)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "esse módulo não existe"));
        var ocupante = destino.getPublicacao();
        if (ocupante != null && !ocupante.getId().equals(publicacaoId)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "o Módulo " + numero + " já tem a aula “" + ocupante.getTitulo() + "”");
        }
        // Se a aula estava em outro módulo, sai de lá primeiro (publicacao_id é UNIQUE).
        modulos.findByPublicacaoId(publicacaoId).filter(m -> m != destino).ifPresent(anterior -> {
            anterior.soltarAula();
            modulos.flush();
        });
        destino.ligarAula(aula);
        return ModuloDaAula.de(destino);
    }

    @Transactional
    void soltarAula(Long publicacaoId) {
        modulos.findByPublicacaoId(publicacaoId).ifPresent(Modulo::soltarAula);
    }

    private Curso buscar(Long id) {
        return cursos.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "curso não encontrado"));
    }

    private static ResponseStatusException slugEmUso() {
        return new ResponseStatusException(HttpStatus.CONFLICT, "slug já está em uso");
    }
}
