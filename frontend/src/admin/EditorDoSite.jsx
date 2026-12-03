import { useEffect, useState } from 'react'
import { buscarConteudoDoSite } from '../api'
import { salvarCertificacoes, salvarPos, salvarProjetos } from './apiAdmin'
import ListaEditavel from './ListaEditavel'
import { comChave } from './chave'

const cores = ['#ffd6d6', '#d6f2f7', '#e3e0ff', '#e8f5c8', '#fff1b8', '#ffdfee', '#d5f0e3', '#ffe3c7']
const texto = (v) => (v ?? '').trim() || null

// Campo de texto simples ligado a um item da lista.
function Campo({ rotulo, item, campo, mudar, flex = '1 1 240px', obrigatorio, ...props }) {
  return (
    <label className="campo" style={{ flex }}>{rotulo}
      <input value={item[campo] ?? ''} onChange={(e) => mudar(campo, e.target.value)} required={obrigatorio} {...props} />
    </label>
  )
}

// As etapas de uma pós: uma lista pequena dentro do item.
function Etapas({ etapas, aoMudar }) {
  const mudar = (i, campo, valor) => aoMudar(etapas.map((e, j) => (j === i ? { ...e, [campo]: valor } : e)))
  const mover = (i, passo) => {
    const lista = [...etapas]
    ;[lista[i], lista[i + passo]] = [lista[i + passo], lista[i]]
    aoMudar(lista)
  }
  return (
    <div className="campo" style={{ flex: '1 1 100%' }}>Etapas
      {etapas.map((e, i) => (
        <div key={e.chave} className="etapa-linha">
          <input className="mono" value={e.tag} onChange={(ev) => mudar(i, 'tag', ev.target.value)} placeholder="etapa-1" required maxLength={100} style={{ flex: '0 1 160px' }} />
          <input value={e.descricao ?? ''} onChange={(ev) => mudar(i, 'descricao', ev.target.value)} placeholder="O que foi feito nessa etapa" maxLength={500} style={{ flex: '1 1 300px' }} />
          <button type="button" className="ferramenta" aria-label={`Subir etapa ${i + 1}`} disabled={i === 0} onClick={() => mover(i, -1)}>↑</button>
          <button type="button" className="ferramenta" aria-label={`Descer etapa ${i + 1}`} disabled={i === etapas.length - 1} onClick={() => mover(i, 1)}>↓</button>
          <button type="button" className="ferramenta" aria-label={`Remover etapa ${i + 1}`} onClick={() => aoMudar(etapas.filter((_, j) => j !== i))}>✕</button>
        </div>
      ))}
      <span><button type="button" className="link-botao" onClick={() => aoMudar([...etapas, comChave({ tag: `etapa-${etapas.length + 1}`, descricao: '' })])}>+ adicionar etapa</button></span>
    </div>
  )
}

export default function EditorDoSite() {
  const [dados, setDados] = useState(null)
  const [erro, setErro] = useState(false)

  useEffect(() => {
    const controle = new AbortController()
    buscarConteudoDoSite(controle.signal)
      .then((site) => setDados({
        pos: site.pos.map((p) => comChave({ ...p, etapas: p.etapas.map(comChave) })),
        projetos: site.projetos.map(comChave),
        certificacoes: site.certificacoes.map(comChave),
      }))
      .catch((e) => { if (e.name !== 'AbortError') setErro(true) })
    return () => controle.abort()
  }, [])

  if (erro) return <main className="container hero"><p className="erro">Não foi possível carregar a página inicial.</p></main>
  if (!dados) return <main className="container hero"><p className="texto-3">Carregando…</p></main>

  const mudarLista = (nome) => (lista) => setDados((atual) => ({ ...atual, [nome]: lista }))

  return (
    <main className="container editor">
      <div className="secao-topo">
        <h2 style={{ fontSize: 32, letterSpacing: '-0.02em' }}>Página inicial</h2>
        <a href="/#pos" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--link)', fontSize: 15 }}>Ver no site ↗</a>
      </div>
      <p className="texto-3" style={{ margin: '0 0 32px' }}>Cada seção é salva separadamente. A ordem aqui é a ordem no site.</p>

      <ListaEditavel
        titulo="Pós-graduação" nomeDoItem="pós" itens={dados.pos} aoMudar={mudarLista('pos')}
        novo={() => ({ titulo: '', instituicao: '', previsao: '', situacao: 'Em andamento', descricao: '', etapas: [] })}
        salvar={salvarPos}
        limparParaSalvar={(p) => ({
          titulo: p.titulo.trim(), instituicao: texto(p.instituicao), previsao: texto(p.previsao), situacao: texto(p.situacao),
          descricao: texto(p.descricao), etapas: p.etapas.map((e) => ({ tag: e.tag.trim(), descricao: texto(e.descricao) })),
        })}
        campos={(p, mudar) => (
          <>
            <Campo rotulo="Projeto" item={p} campo="titulo" mudar={mudar} obrigatorio maxLength={200} placeholder="skoob-api" />
            <Campo rotulo="Instituição" item={p} campo="instituicao" mudar={mudar} maxLength={200} />
            <Campo rotulo="Previsão" item={p} campo="previsao" mudar={mudar} maxLength={200} placeholder="conclusão prevista em 2027" />
            <Campo rotulo="Situação (selo)" item={p} campo="situacao" mudar={mudar} maxLength={100} flex="1 1 160px" />
            <Campo rotulo="Descrição" item={p} campo="descricao" mudar={mudar} maxLength={1000} flex="1 1 100%" />
            <Etapas etapas={p.etapas} aoMudar={(etapas) => mudar('etapas', etapas)} />
          </>
        )}
      />

      <ListaEditavel
        titulo="Projetos" nomeDoItem="projeto" itens={dados.projetos} aoMudar={mudarLista('projetos')}
        novo={() => ({ nome: '', descricao: '', stack: '', link: '' })}
        salvar={salvarProjetos}
        limparParaSalvar={(p) => ({ nome: p.nome.trim(), descricao: texto(p.descricao), stack: texto(p.stack), link: texto(p.link) })}
        campos={(p, mudar) => (
          <>
            <Campo rotulo="Nome" item={p} campo="nome" mudar={mudar} obrigatorio maxLength={200} className="mono" />
            <Campo rotulo="Stack" item={p} campo="stack" mudar={mudar} maxLength={200} placeholder="Java 21 · Spring Boot" />
            <Campo rotulo="Link" item={p} campo="link" mudar={mudar} maxLength={1000} placeholder="/cursos/consumer ou https://github.com/…" pattern="(/|https://)\S*" />
            <Campo rotulo="Descrição" item={p} campo="descricao" mudar={mudar} maxLength={500} flex="1 1 100%" />
          </>
        )}
      />

      <ListaEditavel
        titulo="Certificações" nomeDoItem="certificação" itens={dados.certificacoes} aoMudar={mudarLista('certificacoes')}
        novo={(n) => ({ nome: '', codigo: '', cor: cores[n % cores.length], concluida: false })}
        salvar={salvarCertificacoes}
        limparParaSalvar={(c) => ({ nome: c.nome.trim(), codigo: texto(c.codigo), cor: c.cor, concluida: c.concluida })}
        campos={(c, mudar) => (
          <>
            <Campo rotulo="Nome" item={c} campo="nome" mudar={mudar} obrigatorio maxLength={200} flex="2 1 300px" />
            <Campo rotulo="Código / situação" item={c} campo="codigo" mudar={mudar} maxLength={200} placeholder="1Z0-830 · estudando" />
            <label className="campo" style={{ flex: '0 0 64px' }}>Cor
              <input type="color" value={c.cor} onChange={(e) => mudar('cor', e.target.value)} style={{ padding: 2, height: 42 }} />
            </label>
            <label className="check" style={{ flex: '1 1 140px', alignSelf: 'flex-end', marginBottom: 10 }}>
              <input type="checkbox" checked={c.concluida} onChange={(e) => mudar('concluida', e.target.checked)} /> Concluída
            </label>
          </>
        )}
      />
    </main>
  )
}
