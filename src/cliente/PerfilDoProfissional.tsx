import { AVALIACOES, acharProfissional, dinheiro } from '../dados'
import { Avatar, Botao, Cabecalho, Estrelas, Etiqueta, TituloSecao } from '../base/pecas'

/// O perfil de quem vai entrar na casa dele.
///
/// A verificação vem antes de tudo, inclusive do preço. É a única informação
/// que responde a pergunta que a pessoa está realmente fazendo: posso deixar
/// esse desconhecido entrar? Preço se negocia, confiança não.
export function PerfilDoProfissional({ profissionalId, aoVoltar, aoChamar, aoConversar }: {
  profissionalId: string
  aoVoltar: () => void
  aoChamar: () => void
  aoConversar: () => void
}) {
  const p = acharProfissional(profissionalId)

  return (
    <div className="tela">
      <Cabecalho titulo="" aoVoltar={aoVoltar}
                 direita={<button style={{ fontSize: 18 }} aria-label="Favoritar">🤍</button>} />

      <div className="rolo">
        <div className="surge" style={{ textAlign: 'center', paddingBottom: 6 }}>
          <Avatar iniciais={p.foto} tamanho={84} />
          <h2 style={{ fontSize: 20, fontWeight: 800, marginTop: 10, letterSpacing: '-0.3px' }}>
            {p.nome}
          </h2>
          <p style={{ fontSize: 13.5, color: 'var(--tinta-media)', marginTop: 2 }}>
            {p.oficio} · {p.distanciaKm} km de você
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 7, marginTop: 9 }}>
            {p.verificado && <Etiqueta tom="verde">✓ Verificado</Etiqueta>}
            <Etiqueta tom="amarela">★ {p.nota.toFixed(1).replace('.', ',')}</Etiqueta>
            <Etiqueta tom="marinha">{p.experiencia}</Etiqueta>
          </div>
        </div>

        <div className="cartao surge-2" style={{ marginTop: 16, display: 'flex' }}>
          {[
            { n: p.avaliacoes, r: 'avaliações' },
            { n: `${p.servicosHoje}`, r: 'serviços hoje' },
            { n: p.nota.toFixed(1).replace('.', ','), r: 'nota média' },
          ].map((c, i) => (
            <div key={i} style={{
              flex: 1, textAlign: 'center',
              borderLeft: i ? '1px solid var(--linha)' : undefined,
            }}>
              <p style={{ fontSize: 17, fontWeight: 800 }}>{c.n}</p>
              <p style={{ fontSize: 10.5, color: 'var(--tinta-fraca)', marginTop: 1 }}>{c.r}</p>
            </div>
          ))}
        </div>

        <TituloSecao>Sobre</TituloSecao>
        <p style={{ fontSize: 13.5, lineHeight: 1.55, color: 'var(--tinta-media)' }}>
          {p.sobre}
        </p>

        <TituloSecao link="Ver todas">Avaliações</TituloSecao>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {AVALIACOES.map((a) => (
            <div key={a.id} className="cartao">
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <Avatar iniciais={a.iniciais} tamanho={32} cor="var(--amarelo)" />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 13, fontWeight: 700 }}>{a.autor}</p>
                  <p style={{ fontSize: 11, color: 'var(--tinta-fraca)' }}>{a.quando}</p>
                </div>
                <Estrelas nota={a.nota} />
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--tinta-media)', marginTop: 8 }}>
                {a.texto}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* A barra fica fixa e fora da rolagem: a decisão de chamar aparece a
          qualquer altura da leitura, sem obrigar a voltar ao topo nem a rolar
          até o fim das avaliações. */}
      <div className="barra-de-acao">
        <button className="botao vazio" style={{ width: 54, minWidth: 54 }}
                onClick={aoConversar} aria-label="Conversar">💬</button>
        <Botao tom="amarelo" aoTocar={aoChamar}>
          Chamar · {dinheiro(p.aPartirDe)}
        </Botao>
      </div>
    </div>
  )
}
