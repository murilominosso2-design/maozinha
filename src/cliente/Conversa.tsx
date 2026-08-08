import { CONVERSAS, acharProfissional } from '../dados'
import { Avatar, Cabecalho, Etiqueta } from '../base/pecas'

export function Conversa({ conversaId, aoVoltar }: {
  conversaId: string
  aoVoltar: () => void
}) {
  const v = CONVERSAS.find((c) => c.id === conversaId) ?? CONVERSAS[0]
  const p = acharProfissional(v.comId)

  return (
    <div className="tela">
      <Cabecalho
        titulo={p.nome}
        aoVoltar={aoVoltar}
        direita={<Etiqueta tom="verde">● online</Etiqueta>}
      />

      <div className="rolo conversa">
        {v.mensagens.map((m, i) => (
          <div key={i} className={`balao ${m.de === 'eu' ? 'meu' : 'dele'}`}>
            {m.de === 'ele' && i === 0 && (
              <Avatar iniciais={p.foto} tamanho={28} />
            )}
            <div>
              <p>{m.texto}</p>
              <span className="hora">{m.hora}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Campo desligado de propósito: isto é protótipo visual, e um campo que
          aceita digitação sem enviar nada promete uma coisa que não existe.
          Melhor não fingir. */}
      <div className="barra-de-acao">
        <input className="campo" placeholder="Escreva uma mensagem" readOnly />
        <button className="botao amarelo" style={{ width: 54, minWidth: 54 }}
                aria-label="Enviar">➤</button>
      </div>
    </div>
  )
}
