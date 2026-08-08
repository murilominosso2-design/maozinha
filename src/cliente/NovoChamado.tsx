import { useState } from 'react'
import { CLIENTE, acharProfissional, dinheiro } from '../dados'
import { Avatar, Botao, Cabecalho, Etiqueta } from '../base/pecas'

/// O pedido.
///
/// Tudo já vem preenchido com o que dá pra saber — endereço padrão, pagamento
/// padrão, agora. Um formulário em branco transforma "preciso de um
/// eletricista" em cinco decisões, e a maior parte delas tem uma resposta
/// óbvia que o app já conhece.
export function NovoChamado({ profissionalId, aoVoltar, aoConfirmar }: {
  profissionalId: string
  aoVoltar: () => void
  aoConfirmar: () => void
}) {
  const p = acharProfissional(profissionalId)
  const [quando, setQuando] = useState('agora')
  const [endereco, setEndereco] = useState(CLIENTE.enderecos[0].id)
  const [pagamento, setPagamento] = useState(CLIENTE.pagamentos[0].id)

  return (
    <div className="tela">
      <Cabecalho titulo="Novo chamado" aoVoltar={aoVoltar} />

      <div className="rolo">
        <div className="cartao surge" style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          <Avatar iniciais={p.foto} tamanho={46} />
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 14, fontWeight: 800 }}>{p.nome}</p>
            <p style={{ fontSize: 12, color: 'var(--tinta-media)' }}>
              {p.oficio} · {p.distanciaKm} km
            </p>
          </div>
          <Etiqueta tom="amarela">★ {p.nota.toFixed(1).replace('.', ',')}</Etiqueta>
        </div>

        <p className="rotulo-campo">O que você precisa?</p>
        <textarea className="campo"
                  placeholder="Conte o que está acontecendo. Quanto mais detalhe, melhor o orçamento."
                  defaultValue="A tomada da cozinha parou de funcionar depois que caiu a energia." />

        <p className="rotulo-campo">Quando</p>
        <div className="escolhas">
          {[
            { id: 'agora', r: 'Agora' },
            { id: 'hoje', r: 'Hoje à tarde' },
            { id: 'agendar', r: 'Agendar' },
          ].map((o) => (
            <button key={o.id}
                    className={`escolha ${quando === o.id ? 'marcada' : ''}`}
                    onClick={() => setQuando(o.id)}>
              {o.r}
            </button>
          ))}
        </div>

        <p className="rotulo-campo">Onde</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {CLIENTE.enderecos.map((e) => (
            <button key={e.id}
                    className={`opcao ${endereco === e.id ? 'marcada' : ''}`}
                    onClick={() => setEndereco(e.id)}>
              <span className="marca-radio" aria-hidden />
              <span style={{ flex: 1, textAlign: 'left' }}>
                <span className="opcao-titulo">{e.apelido}</span>
                <span className="opcao-sub">{e.linha}</span>
              </span>
            </button>
          ))}
        </div>

        <p className="rotulo-campo">Como pagar</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {CLIENTE.pagamentos.map((f) => (
            <button key={f.id}
                    className={`opcao ${pagamento === f.id ? 'marcada' : ''}`}
                    onClick={() => setPagamento(f.id)}>
              <span className="marca-radio" aria-hidden />
              <span style={{ flex: 1, textAlign: 'left' }}>
                <span className="opcao-titulo">{f.tipo}</span>
                <span className="opcao-sub">{f.descricao}</span>
              </span>
            </button>
          ))}
        </div>

        {/* O preço é uma estimativa e o app diz isso com todas as letras.
            Serviço em casa quase sempre muda depois que o profissional vê o
            problema, e prometer valor fechado aqui criaria a briga na porta
            de casa, que é o pior lugar possível pra ela acontecer. */}
        <div className="cartao" style={{ marginTop: 18, background: 'var(--amarelo-fundo)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: 13, color: 'var(--tinta-media)' }}>Estimativa</span>
            <span style={{ fontSize: 20, fontWeight: 800 }}>{dinheiro(p.aPartirDe)}</span>
          </div>
          <p style={{ fontSize: 11.5, color: 'var(--tinta-media)', marginTop: 6, lineHeight: 1.45 }}>
            O valor final é combinado com {p.nome.split(' ')[0]} depois que ele vir o
            serviço. Você aprova antes de qualquer cobrança.
          </p>
        </div>
      </div>

      <div className="barra-de-acao">
        <Botao tom="amarelo" aoTocar={aoConfirmar}>Pedir uma mãozinha</Botao>
      </div>
    </div>
  )
}
