import { PROFISSIONAIS, acharCategoria, dinheiro } from '../dados'
import { Avatar, Cabecalho, Estrelas, VazioDeTudo } from '../base/pecas'

/// Os profissionais de uma categoria.
///
/// Ordenados por distância e não por nota, e isso é escolha de produto: numa
/// emergência elétrica quem está a um quilômetro vale mais que quem tem meia
/// estrela a mais e está a dez. A nota fica visível pra quem quiser trocar.
export function ListaDeProfissionais({ categoriaId, aoVoltar, aoAbrirProfissional }: {
  categoriaId: string
  aoVoltar: () => void
  aoAbrirProfissional: (id: string) => void
}) {
  const categoria = acharCategoria(categoriaId)
  const lista = PROFISSIONAIS
    .filter((p) => p.categoria === categoriaId)
    .sort((a, b) => a.distanciaKm - b.distanciaKm)

  return (
    <div className="tela">
      <Cabecalho titulo={categoria.nome} aoVoltar={aoVoltar} />
      <div className="rolo">
        <p style={{ fontSize: 12.5, color: 'var(--tinta-media)', marginBottom: 14 }}>
          {lista.length === 1 ? '1 profissional' : `${lista.length} profissionais`} perto de você
          · a partir de {dinheiro(categoria.aPartirDe)}
        </p>

        {lista.length === 0 ? (
          <VazioDeTudo desenho="🔍"
                       texto={`Ainda não temos ninguém de ${categoria.nome.toLowerCase()} perto de você. Estamos procurando.`} />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {lista.map((p) => (
              <button key={p.id} className="cartao linha-profissional surge"
                      onClick={() => aoAbrirProfissional(p.id)}>
                <Avatar iniciais={p.foto} tamanho={48} />
                <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                  <p className="nome-linha">
                    {p.nome}
                    {p.verificado && <span className="verificado">✓</span>}
                  </p>
                  <p className="sub-linha">{p.distanciaKm} km · {p.experiencia} de experiência</p>
                  <Estrelas nota={p.nota} quantas={p.avaliacoes} />
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p className="preco">{dinheiro(p.aPartirDe)}</p>
                  <p className="a-partir">A partir de</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
