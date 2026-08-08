import { useState } from 'react'
import { CHAMADOS, PASSOS, acharProfissional, dinheiro } from '../dados'
import { Avatar, Etiqueta, VazioDeTudo } from '../base/pecas'

const FILTROS = [
  { id: 'andamento', r: 'Em andamento' },
  { id: 'agendados', r: 'Agendados' },
  { id: 'concluidos', r: 'Concluídos' },
  { id: 'cancelados', r: 'Cancelados' },
] as const

type Filtro = (typeof FILTROS)[number]['id']

/// Os quatro estados vêm da referência dele, e a ordem também: o que está
/// acontecendo agora primeiro, o que já acabou por último. Ninguém abre esta
/// tela procurando um serviço de julho.
export function Chamados({ aoAbrir }: { aoAbrir: (id: string) => void }) {
  const [filtro, setFiltro] = useState<Filtro>('andamento')

  const lista = CHAMADOS.filter((c) => {
    if (filtro === 'cancelados') return c.cancelado
    if (c.cancelado) return false
    if (filtro === 'andamento') return c.estado === 'caminho' || c.estado === 'novo'
    if (filtro === 'agendados') return c.estado === 'aceito'
    return c.estado === 'concluido' || c.estado === 'pago' || c.estado === 'avaliado'
  })

  return (
    <div className="tela">
      <header className="cabecalho"><h1>Meus chamados</h1></header>

      <div className="filtros">
        {FILTROS.map((f) => (
          <button key={f.id}
                  className={`filtro ${filtro === f.id ? 'marcado' : ''}`}
                  onClick={() => setFiltro(f.id)}>
            {f.r}
          </button>
        ))}
      </div>

      <div className="rolo">
        {lista.length === 0 ? (
          <VazioDeTudo desenho="📋" texto="Nada por aqui ainda." />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {lista.map((c) => {
              const p = acharProfissional(c.profissionalId)
              const passo = PASSOS.find((s) => s.id === c.estado)
              return (
                <button key={c.id} className="cartao surge" style={{ textAlign: 'left' }}
                        onClick={() => aoAbrir(c.id)}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                    <Avatar iniciais={p.foto} tamanho={42} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: 13.5, fontWeight: 800 }}>{c.titulo}</p>
                      <p style={{ fontSize: 11.5, color: 'var(--tinta-media)', marginTop: 2 }}>
                        {p.nome} · {c.quando}
                      </p>
                    </div>
                    <p style={{ fontSize: 14, fontWeight: 800 }}>{dinheiro(c.valor)}</p>
                  </div>
                  <div style={{ marginTop: 10 }}>
                    {c.cancelado
                      ? <Etiqueta tom="vermelha">Cancelado</Etiqueta>
                      : c.estado === 'caminho'
                        ? <Etiqueta tom="amarela">🚗 {passo?.titulo}</Etiqueta>
                        : c.estado === 'avaliado'
                          ? <Etiqueta tom="verde">✓ Concluído e avaliado</Etiqueta>
                          : <Etiqueta tom="marinha">{passo?.titulo}</Etiqueta>}
                  </div>
                </button>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
