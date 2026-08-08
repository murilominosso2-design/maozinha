import { EXTRATO, PRESTADOR, dinheiro } from '../dados'
import { Botao, Cabecalho, TituloSecao } from '../base/pecas'

/// A carteira.
///
/// O saque fica no topo, junto do saldo, e não escondido no fim de uma lista.
/// Quem abre esta tela quer uma de duas coisas: ver quanto tem, ou tirar. As
/// duas ficam à mão, e o extrato — que é conferência, não ação — vem depois.
export function Carteira({ aoVoltar }: { aoVoltar: () => void }) {
  const disponivel = 1250
  const aReceber = 340

  return (
    <div className="tela marinha">
      <Cabecalho titulo="Carteira" aoVoltar={aoVoltar} claro />

      <div className="rolo">
        <div className="cartao surge" style={{ background: 'var(--amarelo)' }}>
          <p style={{ fontSize: 12, opacity: 0.75 }}>Disponível para saque</p>
          <p style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-1px', marginTop: 2 }}>
            {dinheiro(disponivel)}
          </p>
          <p style={{ fontSize: 11.5, opacity: 0.7, marginTop: 4 }}>
            + {dinheiro(aReceber)} a receber de serviços em andamento
          </p>
          <div style={{ marginTop: 14 }}>
            <Botao tom="principal">Sacar para minha conta</Botao>
          </div>
        </div>

        <div className="atalhos surge-2" style={{ marginTop: 14 }}>
          {[
            { i: '🏦', r: 'Conta bancária' },
            { i: '📄', r: 'Nota fiscal' },
            { i: '📈', r: 'Relatórios' },
          ].map((a) => (
            <button key={a.r} className="atalho">
              <span aria-hidden>{a.i}</span>
              <span>{a.r}</span>
            </button>
          ))}
        </div>

        <TituloSecao link="Ver tudo">Extrato</TituloSecao>
        <div className="cartao">
          {EXTRATO.map((e, i) => (
            <div key={e.id} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '11px 0',
              borderTop: i ? '1px solid var(--linha)' : undefined,
            }}>
              <span className="sinal" aria-hidden
                    style={{ background: e.valor > 0 ? 'rgb(23 163 74 / 0.12)' : 'rgb(15 45 82 / 0.07)' }}>
                {e.valor > 0 ? '↓' : '↑'}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 13, fontWeight: 700 }}>{e.descricao}</p>
                <p style={{ fontSize: 11, color: 'var(--tinta-fraca)', marginTop: 1 }}>{e.quando}</p>
              </div>
              <p style={{
                fontSize: 13.5, fontWeight: 800,
                color: e.valor > 0 ? 'var(--verde)' : 'var(--tinta-media)',
              }}>
                {e.valor > 0 ? '+' : ''}{dinheiro(e.valor)}
              </p>
            </div>
          ))}
        </div>

        <p style={{ fontSize: 11.5, color: 'var(--tinta-fraca)', marginTop: 14, lineHeight: 1.5 }}>
          O saque cai na conta em até 1 dia útil. A mãozinha cobra {100 - PRESTADOR.taxaConclusao}%
          de taxa por serviço concluído.
        </p>
      </div>
    </div>
  )
}
