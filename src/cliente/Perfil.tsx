import { CLIENTE, dinheiro } from '../dados'
import { Avatar, Etiqueta, TituloSecao } from '../base/pecas'

const LINHAS = [
  { icone: '📍', titulo: 'Endereços', sub: 'Gerencie seus locais' },
  { icone: '💳', titulo: 'Formas de pagamento', sub: 'Cartões, PIX e saldo' },
  { icone: '❤️', titulo: 'Favoritos', sub: 'Seus prestadores favoritos' },
  { icone: '⭐', titulo: 'Avaliações', sub: 'Seus comentários e notas' },
  { icone: '🛟', titulo: 'Ajuda e suporte', sub: 'Fale com a nossa equipe' },
  { icone: '⚙️', titulo: 'Configurações', sub: 'Notificações e privacidade' },
]

export function Perfil() {
  return (
    <div className="tela">
      <header className="cabecalho">
        <h1>Perfil</h1>
        <div className="direita">
          <button style={{ fontSize: 17 }} aria-label="Editar">✎</button>
        </div>
      </header>

      <div className="rolo">
        {/* O cartão amarelo com o saldo é do lado do cliente, e é a única coisa
            amarela desta tela. Cor de marca em tudo vira papel de parede; num
            lugar só, vira ênfase. */}
        <div className="cartao surge" style={{ background: 'var(--amarelo)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Avatar iniciais={CLIENTE.iniciais} tamanho={54} />
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 16, fontWeight: 800 }}>{CLIENTE.nome}</p>
              <p style={{ fontSize: 12, marginTop: 2, opacity: 0.75 }}>{CLIENTE.cidade}</p>
              <div style={{ marginTop: 5 }}>
                <Etiqueta tom="marinha">☆ Cliente desde {CLIENTE.desde}</Etiqueta>
              </div>
            </div>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginTop: 13, paddingTop: 12, borderTop: '1px solid rgb(15 45 82 / 0.13)',
          }}>
            <div>
              <p style={{ fontSize: 11, opacity: 0.7 }}>Saldo Mãozinha</p>
              <p style={{ fontSize: 21, fontWeight: 800, marginTop: 1 }}>
                {dinheiro(CLIENTE.saldo)}
              </p>
            </div>
            <button className="botao principal" style={{ width: 'auto', padding: '0 18px', minHeight: 40 }}>
              Adicionar créditos
            </button>
          </div>
        </div>

        <TituloSecao>Minha conta</TituloSecao>
        <div className="lista-linhas surge-2">
          {LINHAS.map((l) => (
            <button key={l.titulo} className="linha-menu">
              <span className="icone" aria-hidden>{l.icone}</span>
              <span style={{ flex: 1, textAlign: 'left' }}>
                <span className="opcao-titulo">{l.titulo}</span>
                <span className="opcao-sub">{l.sub}</span>
              </span>
              <span className="seta" aria-hidden>›</span>
            </button>
          ))}
        </div>

        <TituloSecao>Meus dados</TituloSecao>
        <div className="cartao">
          {[
            ['E-mail', CLIENTE.email],
            ['Telefone', CLIENTE.telefone],
            ['Nascimento', CLIENTE.nascimento],
          ].map(([r, v], i) => (
            <div key={r} style={{
              display: 'flex', justifyContent: 'space-between', gap: 12,
              padding: '9px 0',
              borderTop: i ? '1px solid var(--linha)' : undefined,
            }}>
              <span style={{ fontSize: 13, color: 'var(--tinta-media)' }}>{r}</span>
              <span style={{ fontSize: 13, fontWeight: 700 }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
