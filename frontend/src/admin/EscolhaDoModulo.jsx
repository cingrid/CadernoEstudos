import { useEffect, useState } from 'react'
import { buscarCurso, listarCursos } from './apiAdmin'

const dois = (n) => String(n).padStart(2, '0')

// Curso e módulo de uma aula. Módulos que já têm outra aula aparecem desabilitados.
export default function EscolhaDoModulo({ aulaId, destino, aoMudar }) {
  const [cursos, setCursos] = useState([])
  const [modulos, setModulos] = useState({ cursoId: null, lista: [] })
  const cursoId = destino?.cursoId ?? null

  useEffect(() => {
    const controle = new AbortController()
    listarCursos(controle.signal).then(setCursos).catch(() => {})
    return () => controle.abort()
  }, [])

  useEffect(() => {
    if (!cursoId) return
    const controle = new AbortController()
    buscarCurso(cursoId, controle.signal)
      .then((curso) => setModulos({ cursoId, lista: curso.modulos }))
      .catch(() => {})
    return () => controle.abort()
  }, [cursoId])

  const lista = modulos.cursoId === cursoId ? modulos.lista : []

  return (
    <>
      <label className="campo" style={{ flex: '2 1 280px' }}>Curso
        <select value={cursoId ?? ''} onChange={(e) => aoMudar(e.target.value ? { cursoId: Number(e.target.value), numero: null } : null)}>
          <option value="">Nenhum (aula solta)</option>
          {cursos.map((c) => <option key={c.id} value={c.id}>{c.titulo}</option>)}
        </select>
      </label>
      <label className="campo" style={{ flex: '2 1 280px' }}>Módulo
        <select value={destino?.numero ?? ''} disabled={!cursoId} required={Boolean(cursoId)}
          onChange={(e) => aoMudar({ cursoId, numero: e.target.value ? Number(e.target.value) : null })}>
          <option value="">{cursoId ? 'Escolha o módulo' : '—'}</option>
          {lista.map((m) => {
            const ocupado = m.publicacaoId && m.publicacaoId !== aulaId
            return (
              <option key={m.numero} value={m.numero} disabled={ocupado}>
                {dois(m.numero)} · {m.titulo}{ocupado ? ` (já tem a aula “${m.publicacaoTitulo}”)` : ''}
              </option>
            )
          })}
        </select>
      </label>
    </>
  )
}
