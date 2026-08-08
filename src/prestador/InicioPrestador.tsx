import { useState } from 'react'
import { PRESTADOR, CHAMADOS, AGENDA, dinheiro } from '../dados'
import { Avatar, Botao, Etiqueta, Mao, TituloSecao } from '../base/pecas'

/// A primeira tela de quem trabalha.
///
/// O interruptor de disponível fica no topo e é a coisa mais visível da tela,
/// porque é a única decisão que muda o dia inteiro dele. Escondê-lo em
/// configurações faria o prestador receber chamado no almoço e no domingo, e
/// nada afasta mais rápido do que isso.
export function InicioPrestador({ aoVerChamados, aoAbrirCarteira }: {
  aoVerChamados: () => void
  aoAbrirCarteira: () => void
}) {
  const [disponivel, setDisponivel] = useState(true)
  const novos = CHAMADOS.filter((c) => !c.cancelado).slice(0, 3)
  const agora = AGENDA.find((a) => a.estado === 'agora')

  return (
    <div className="tela marinha">
      <header className="cabecalho">
        <Mao tamanho={32} cor="#FFC107" />
        <div>
          <p style={{ fontSize: 15, fontWeight: 800, color: '#fff' }}>
            Olá, {PRESTADOR.nome.split(' ')[0]}!
          </p>
          <p style={{ fontSize: 12, color: 'rgb(255 255 255 / 0.6)' }}>{PRESTADOR.oficio}</p>
        </div>
        <div className="direita">
          <button style={{ fontSize: 19 }} aria-label="Avisos">🔔</button>
        </div>
      </header>

      <div className="rolo">
        <div className="cartao surge interruptor">
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 14.5, fontWeight: 800 }}>
              {disponivel ? 'Você está disponível' : 'Você está indisponível'}
            </p>
            <p style={{ fontSize: 12, color: 'var(--tinta-media)', marginTop: 2 }}>
              {disponivel
                ? 'Recebendo chamados perto de você'
                : 'Ninguém consegue te chamar agora'}
            </p>
          </div>
          <button className={`chave ${disponivel ? 'ligada' : ''}`}
                  onClick={() => setDisponivel(!disponivel)}
                  aria-label="Disponibilidade">
            <span />
          </button>
        </div>

        <button className="cartao surge-2 ganhos" onClick={aoAbrirCarteira}>
          <div style={{ flex: 1, textAlign: 'left' }}>
            <p style={{ fontSize: 11.5, color: 'var(--tinta-media)' }}>Seus ganhos</p>
            <p style={{ fontSize: 25, fontWeight: 800, marginTop: 1 }}>
              {dinheiro(PRESTADOR.ganhosSemana)}
            </p>
            <p style={{ fontSize: 11, color: 'var(--tinta-fraca)', marginTop: 1 }}>esta semana</p>
          </div>
          <span className="grafico" aria-hidden>
            {[38, 52, 30, 66, 48, 74, 60].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </span>
        </button>

        <div className="atalhos surge-2">
          {[
            { i: '🟢', r: 'Disponível' },
            { i: '📅', r: 'Agenda' },
            { i: '💳', r: 'Carteira' },
            { i: '📄', r: 'Extrato' },
          ].map((a) => (
            <button key={a.r} className="atalho" onClick={aoAbrirCarteira}>
              <span aria-hidden>{a.i}</span>
              <span>{a.r}</span>
            </button>
          ))}
        </div>

        {agora && (
          <>
            <TituloSecao>Agora</TituloSecao>
            <div className="cartao" style={{ borderLeft: '4px solid var(--amarelo)' }}>
              <p style={{ fontSize: 14, fontWeight: 800 }}>{agora.titulo}</p>
              <p style={{ fontSize: 12, color: 'var(--tinta-media)', marginTop: 3 }}>
                🕑 {agora.hora} · 📍 {agora.onde}
              </p>
              <div style={{ display: 'flex', gap: 8, marginTop: 11 }}>
                <Botao tom="vazio">A caminho</Botao>
                <Botao tom="principal">Concluir</Botao>
              </div>
            </div>
          </>
        )}

        <TituloSecao link="Ver todos" aoTocarLink={aoVerChamados}>
          Chamados esperando
        </TituloSecao>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {novos.map((c) => (
            <div key={c.id} className="cartao">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Avatar iniciais="EV" tamanho={38} cor="var(--amarelo)" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 13.5, fontWeight: 800 }}>{c.titulo}</p>
                  <p style={{ fontSize: 11.5, color: 'var(--tinta-media)', marginTop: 1 }}>
                    {c.endereco} · {c.quando}
                  </p>
                </div>
                <Etiqueta tom="amarela">{dinheiro(c.valor)}</Etiqueta>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 11 }}>
                <Botao tom="fantasma">Recusar</Botao>
                <Botao tom="amarelo">Aceitar</Botao>
              </div>
            </div>
          ))}
        </div>

        <TituloSecao>Seu desempenho</TituloSecao>
        <div className="cartao" style={{ display: 'flex' }}>
          {[
            { n: PRESTADOR.servicosRealizados, r: 'Serviços realizados' },
            { n: `${PRESTADOR.taxaConclusao}%`, r: 'Taxa de conclusão' },
            { n: PRESTADOR.nota.toFixed(1).replace('.', ','), r: 'Avaliação média' },
          ].map((c, i) => (
            <div key={i} style={{
              flex: 1, textAlign: 'center',
              borderLeft: i ? '1px solid var(--linha)' : undefined,
            }}>
              <p style={{ fontSize: 18, fontWeight: 800, color: 'var(--verde)' }}>{c.n}</p>
              <p style={{ fontSize: 10, color: 'var(--tinta-fraca)', marginTop: 2 }}>{c.r}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
