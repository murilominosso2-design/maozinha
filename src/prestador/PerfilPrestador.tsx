import { PRESTADOR, dinheiro } from '../dados'
import { Avatar, Estrelas, Etiqueta, TituloSecao } from '../base/pecas'

const LINHAS = [
  { icone: '🧰', titulo: 'Meus serviços', sub: 'Gerencie os serviços oferecidos' },
  { icone: '⭐', titulo: 'Avaliações', sub: 'Veja o que os clientes dizem' },
  { icone: '📜', titulo: 'Certificações', sub: 'Documentos e certificados' },
  { icone: '⚙️', titulo: 'Configurações', sub: 'Notificações e preferências' },
  { icone: '🛟', titulo: 'Central de ajuda', sub: 'Dúvidas e suporte' },
]

export function PerfilPrestador({ aoAbrirCarteira }: { aoAbrirCarteira: () => void }) {
  return (
    <div className="tela marinha">
      <header className="cabecalho">
        <h1 style={{ color: '#fff' }}>Meu perfil</h1>
        <div className="direita">
          <button style={{ fontSize: 17 }} aria-label="Editar">✎</button>
        </div>
      </header>

      <div className="rolo">
        <div className="cartao surge" style={{ textAlign: 'center' }}>
          <Avatar iniciais={PRESTADOR.iniciais} tamanho={76} />
          <h2 style={{ fontSize: 19, fontWeight: 800, marginTop: 9 }}>
            {PRESTADOR.nome}
            {PRESTADOR.verificado && <span className="verificado">✓</span>}
          </h2>
          <p style={{ fontSize: 13, color: 'var(--tinta-media)', marginTop: 2 }}>
            {PRESTADOR.oficio} · {PRESTADOR.cidade}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 7 }}>
            <Estrelas nota={PRESTADOR.nota} quantas={PRESTADOR.avaliacoes} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 7, marginTop: 10 }}>
            <Etiqueta tom="verde">● Online</Etiqueta>
            <Etiqueta tom="marinha">{PRESTADOR.experiencia}</Etiqueta>
          </div>
        </div>

        {/* A verificação é o ativo mais valioso do prestador: é ela que faz um
            desconhecido aceitar abrir a porta de casa. Por isso fica em bloco
            próprio e não numa linha de lista. */}
        <TituloSecao>Verificação</TituloSecao>
        <div className="cartao">
          {[
            ['Documento verificado', true],
            ['CPF verificado', true],
            ['Antecedentes', true],
            ['Certificação profissional', true],
          ].map(([r, ok], i) => (
            <div key={r as string} style={{
              display: 'flex', alignItems: 'center', gap: 9,
              padding: '9px 0',
              borderTop: i ? '1px solid var(--linha)' : undefined,
            }}>
              <span style={{ flex: 1, fontSize: 13 }}>{r}</span>
              <span style={{ color: ok ? 'var(--verde)' : 'var(--tinta-fraca)', fontWeight: 800 }}>
                {ok ? '✓' : '—'}
              </span>
            </div>
          ))}
        </div>

        <TituloSecao>Desempenho</TituloSecao>
        <div className="cartao" style={{ display: 'flex' }}>
          {[
            { n: PRESTADOR.servicosRealizados, r: 'Serviços' },
            { n: `${PRESTADOR.taxaConclusao}%`, r: 'Conclusão' },
            { n: dinheiro(PRESTADOR.ganhosSemana), r: 'Na semana' },
          ].map((c, i) => (
            <div key={i} style={{
              flex: 1, textAlign: 'center',
              borderLeft: i ? '1px solid var(--linha)' : undefined,
            }}>
              <p style={{ fontSize: 15, fontWeight: 800 }}>{c.n}</p>
              <p style={{ fontSize: 10, color: 'var(--tinta-fraca)', marginTop: 2 }}>{c.r}</p>
            </div>
          ))}
        </div>

        <TituloSecao>Sobre você</TituloSecao>
        <div className="cartao">
          <p style={{ fontSize: 13, lineHeight: 1.55, color: 'var(--tinta-media)' }}>
            {PRESTADOR.sobre}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 11 }}>
            {PRESTADOR.servicos.map((s) => <Etiqueta key={s} tom="amarela">{s}</Etiqueta>)}
          </div>
        </div>

        <TituloSecao>Minha conta</TituloSecao>
        <div className="lista-linhas">
          <button className="linha-menu" onClick={aoAbrirCarteira}>
            <span className="icone" aria-hidden>💳</span>
            <span style={{ flex: 1, textAlign: 'left' }}>
              <span className="opcao-titulo">Carteira</span>
              <span className="opcao-sub">Saldo, extrato e saque</span>
            </span>
            <span className="seta" aria-hidden>›</span>
          </button>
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
      </div>
    </div>
  )
}
