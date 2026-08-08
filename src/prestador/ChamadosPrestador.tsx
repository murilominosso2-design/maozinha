import { useState } from 'react'
import { CHAMADOS, dinheiro } from '../dados'
import { Avatar, Botao, Etiqueta, VazioDeTudo } from '../base/pecas'

const FILTROS = [
  { id: 'novos', r: 'Novos' },
  { id: 'aceitos', r: 'Aceitos' },
  { id: 'concluidos', r: 'Concluídos' },
] as const

type Filtro = (typeof FILTROS)[number]['id']

export function ChamadosPrestador() {
  const [filtro, setFiltro] = useState<Filtro>('novos')

  const lista = CHAMADOS.filter((c) => {
    if (c.cancelado) return false
    if (filtro === 'novos') return c.estado === 'novo' || c.estado === 'caminho'
    if (filtro === 'aceitos') return c.estado === 'aceito'
    return ['concluido', 'pago', 'avaliado'].includes(c.estado)
  })

  return (
    <div className="tela marinha">
      <header className="cabecalho"><h1 style={{ color: '#fff' }}>Chamados</h1></header>

      <div className="filtros escuros">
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
          <VazioDeTudo desenho="🔔" texto="Nenhum chamado aqui por enquanto." />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {lista.map((c) => (
              <div key={c.id} className="cartao surge">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Avatar iniciais="EV" tamanho={40} cor="var(--amarelo)" />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13.5, fontWeight: 800 }}>{c.titulo}</p>
                    <p style={{ fontSize: 11.5, color: 'var(--tinta-media)', marginTop: 1 }}>
                      Eliziana V. · {c.quando}
                    </p>
                  </div>
                  <Etiqueta tom="amarela">{dinheiro(c.valor)}</Etiqueta>
                </div>

                <p style={{ fontSize: 12, color: 'var(--tinta-media)', marginTop: 9 }}>
                  📍 {c.endereco}
                </p>

                {filtro === 'novos' ? (
                  <div style={{ display: 'flex', gap: 8, marginTop: 11 }}>
                    <Botao tom="fantasma">Recusar</Botao>
                    <Botao tom="amarelo">Aceitar</Botao>
                  </div>
                ) : filtro === 'aceitos' ? (
                  <div style={{ display: 'flex', gap: 8, marginTop: 11 }}>
                    <Botao tom="vazio">Conversar</Botao>
                    <Botao tom="principal">A caminho</Botao>
                  </div>
                ) : (
                  <div style={{ marginTop: 10 }}>
                    <Etiqueta tom="verde">✓ Pago e avaliado</Etiqueta>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
