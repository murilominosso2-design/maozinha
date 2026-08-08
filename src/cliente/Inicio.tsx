import { CATEGORIAS, PROFISSIONAIS, CHAMADOS, CLIENTE, acharProfissional, dinheiro } from '../dados'
import { Avatar, Estrelas, Mao, TituloSecao } from '../base/pecas'

// ─────────────────────────────────────────────────────────────────────────────
// A PRIMEIRA TELA DO CLIENTE.
//
// A ordem das seções é a ordem da urgência, e não a da hierarquia do produto.
//
// Primeiro o chamado em andamento, se houver: quem tem um eletricista a
// caminho abre o app pra saber onde ele está, não pra procurar outro. Deixar
// isso abaixo das categorias faria a pessoa rolar a tela toda pra achar a
// única coisa que ela veio ver.
//
// Depois a busca, as categorias e os profissionais perto — que é a ordem da
// referência que ele trouxe.
// ─────────────────────────────────────────────────────────────────────────────

export function Inicio({ aoAbrirCategoria, aoAbrirProfissional, aoAcompanhar }: {
  aoAbrirCategoria: (id: string) => void
  aoAbrirProfissional: (id: string) => void
  aoAcompanhar: (id: string) => void
}) {
  const andando = CHAMADOS.find((c) => c.estado === 'caminho' && !c.cancelado)

  return (
    <div className="tela">
      <header className="cabecalho">
        <Mao tamanho={34} cor="#FFC107" />
        <div>
          <p style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.2px' }}>
            Olá, {CLIENTE.nome.split(' ')[0]}!
          </p>
          <p style={{ fontSize: 12, color: 'var(--tinta-media)' }}>
            Precisa de uma mãozinha hoje?
          </p>
        </div>
        <div className="direita">
          <button style={{ fontSize: 19 }} aria-label="Avisos">🔔</button>
        </div>
      </header>

      <div className="rolo">
        <input className="campo surge" placeholder="🔍  O que você precisa?" readOnly />

        {andando && (
          <button className="cartao surge-2"
                  onClick={() => aoAcompanhar(andando.id)}
                  style={{
                    width: '100%', marginTop: 14, textAlign: 'left',
                    display: 'flex', alignItems: 'center', gap: 12,
                    background: 'var(--marinho)', color: '#fff',
                  }}>
            <Avatar iniciais={acharProfissional(andando.profissionalId).foto}
                    tamanho={42} cor="#FFC107" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: 13.5, fontWeight: 800 }}>
                Sua mãozinha está a caminho
              </p>
              <p style={{ fontSize: 11.5, opacity: 0.75, marginTop: 2 }}>
                {acharProfissional(andando.profissionalId).nome} · {andando.quando}
              </p>
            </div>
            <span style={{ fontSize: 18, opacity: 0.6 }}>›</span>
          </button>
        )}

        <TituloSecao link="Ver todas">Categorias</TituloSecao>
        <div className="grade-categorias surge-2">
          {CATEGORIAS.map((c) => (
            <button key={c.id} className="categoria" onClick={() => aoAbrirCategoria(c.id)}>
              <span className="desenho" aria-hidden>{c.icone}</span>
              <span className="nome">{c.nome}</span>
            </button>
          ))}
        </div>

        <TituloSecao link="Ver todos">Profissionais perto de você</TituloSecao>
        <div className="surge-3" style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {PROFISSIONAIS.slice(0, 4).map((p) => (
            <button key={p.id} className="cartao linha-profissional"
                    onClick={() => aoAbrirProfissional(p.id)}>
              <Avatar iniciais={p.foto} tamanho={44} />
              <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                <p className="nome-linha">
                  {p.nome}
                  {p.verificado && <span className="verificado" aria-label="Verificado">✓</span>}
                </p>
                <p className="sub-linha">{p.oficio} · {p.servicosHoje} serviços hoje</p>
                <Estrelas nota={p.nota} quantas={p.avaliacoes} />
              </div>
              <div style={{ textAlign: 'right' }}>
                <p className="preco">{dinheiro(p.aPartirDe)}</p>
                <p className="a-partir">A partir de</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
