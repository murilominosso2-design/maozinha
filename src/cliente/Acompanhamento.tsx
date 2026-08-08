import { CHAMADOS, PASSOS, acharProfissional, dinheiro } from '../dados'
import { Avatar, Botao, Cabecalho, Estrelas } from '../base/pecas'

/// O ciclo do chamado, que é a espinha do produto.
///
/// Os seis passos vêm do desenho "MÃOZINHA EM AÇÃO" que ele trouxe. Os que já
/// aconteceram ficam acesos, o atual pulsa, os que faltam ficam apagados —
/// então a pergunta "e agora?" se responde sem ler nada, de relance.
///
/// Mostrar os passos que ainda faltam, em vez de só o atual, é o que tira a
/// ansiedade: a pessoa vê que depois de "chegando" vem "concluído" e depois
/// "pagamento", e para de imaginar que alguma coisa deu errado.
export function Acompanhamento({ chamadoId, aoVoltar, aoConversar, aoAvaliar }: {
  chamadoId: string
  aoVoltar: () => void
  aoConversar: () => void
  aoAvaliar: () => void
}) {
  const c = CHAMADOS.find((x) => x.id === chamadoId) ?? CHAMADOS[0]
  const p = acharProfissional(c.profissionalId)
  const atual = PASSOS.findIndex((s) => s.id === c.estado)

  return (
    <div className="tela">
      <Cabecalho titulo="Acompanhar" aoVoltar={aoVoltar} />

      <div className="rolo">
        <div className="cartao surge" style={{ background: 'var(--marinho)', color: '#fff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Avatar iniciais={p.foto} tamanho={50} cor="var(--amarelo)" />
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 15, fontWeight: 800 }}>{p.nome}</p>
              <p style={{ fontSize: 12, opacity: 0.7, marginTop: 1 }}>{p.oficio}</p>
              <div style={{ marginTop: 4 }}>
                <Estrelas nota={p.nota} quantas={p.avaliacoes} />
              </div>
            </div>
            <button onClick={aoConversar}
                    style={{ fontSize: 20, opacity: 0.9 }} aria-label="Conversar">💬</button>
          </div>
        </div>

        <div className="cartao surge-2" style={{ marginTop: 12 }}>
          <p style={{ fontSize: 14, fontWeight: 800 }}>{c.titulo}</p>
          <p style={{ fontSize: 12, color: 'var(--tinta-media)', marginTop: 3 }}>
            📍 {c.endereco}
          </p>
          <p style={{ fontSize: 12, color: 'var(--tinta-media)', marginTop: 2 }}>
            🕑 {c.quando}
          </p>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
            marginTop: 11, paddingTop: 11, borderTop: '1px solid var(--linha)',
          }}>
            <span style={{ fontSize: 13, color: 'var(--tinta-media)' }}>Valor combinado</span>
            <span style={{ fontSize: 18, fontWeight: 800 }}>{dinheiro(c.valor)}</span>
          </div>
        </div>

        <ol className="trilha surge-3">
          {PASSOS.map((s, i) => (
            <li key={s.id}
                className={`passo ${i < atual ? 'feito' : ''} ${i === atual ? 'agora' : ''}`}>
              <span className="bolinha" aria-hidden>{i < atual ? '✓' : ''}</span>
              <div>
                <p className="passo-titulo">{s.titulo}</p>
                <p className="passo-sub">{s.descricao}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {c.estado === 'avaliado' ? null : (
        <div className="barra-de-acao">
          {c.estado === 'concluido' || c.estado === 'pago' ? (
            <Botao tom="amarelo" aoTocar={aoAvaliar}>Avaliar sua mãozinha</Botao>
          ) : (
            <Botao tom="vazio">Cancelar chamado</Botao>
          )}
        </div>
      )}
    </div>
  )
}
