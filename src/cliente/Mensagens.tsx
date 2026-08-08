import { CONVERSAS, acharProfissional } from '../dados'
import { Avatar, VazioDeTudo } from '../base/pecas'

export function Mensagens({ aoAbrir }: { aoAbrir: (id: string) => void }) {
  return (
    <div className="tela">
      <header className="cabecalho"><h1>Mensagens</h1></header>
      <div className="rolo">
        {CONVERSAS.length === 0 ? (
          <VazioDeTudo desenho="💬" texto="Suas conversas com profissionais aparecem aqui." />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {CONVERSAS.map((v) => {
              const p = acharProfissional(v.comId)
              return (
                <button key={v.id} className="linha-conversa" onClick={() => aoAbrir(v.id)}>
                  <Avatar iniciais={p.foto} tamanho={46} />
                  <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                      <p style={{ fontSize: 14, fontWeight: 800, flex: 1 }}>{p.nome}</p>
                      <span style={{ fontSize: 11, color: 'var(--tinta-fraca)' }}>{v.hora}</span>
                    </div>
                    <p className={`previa ${v.naoLidas ? 'nova' : ''}`}>{v.ultima}</p>
                  </div>
                  {!!v.naoLidas && <span className="bolha-nao-lida">{v.naoLidas}</span>}
                </button>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
