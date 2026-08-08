import { AGENDA } from '../dados'
import { Etiqueta } from '../base/pecas'

const DIAS = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D']
const NUMEROS = [4, 5, 6, 7, 8, 9, 10]
const HOJE = 7

/// A agenda do dia.
///
/// A semana em cima serve pra navegar; o dia embaixo é o que ele veio ver.
/// Uma grade de mês inteiro caberia na tela e não responderia a pergunta que
/// ele faz vinte vezes por dia, que é "o que eu tenho agora e o que vem
/// depois".
export function Agenda() {
  return (
    <div className="tela marinha">
      <header className="cabecalho">
        <h1 style={{ color: '#fff' }}>Agenda</h1>
        <div className="direita">
          <Etiqueta tom="amarela">4 serviços hoje</Etiqueta>
        </div>
      </header>

      <div className="semana">
        {DIAS.map((d, i) => (
          <button key={i} className={`dia ${NUMEROS[i] === HOJE ? 'hoje' : ''}`}>
            <span className="letra">{d}</span>
            <span className="numero">{NUMEROS[i]}</span>
            {[5, 7, 9].includes(NUMEROS[i]) && <span className="ponto" aria-hidden />}
          </button>
        ))}
      </div>

      <div className="rolo">
        <div className="linha-do-tempo">
          {AGENDA.map((a) => (
            <div key={a.id} className={`hora-bloco ${a.estado}`}>
              <span className="hora">{a.hora}</span>
              <div className="cartao">
                <p style={{ fontSize: 13.5, fontWeight: 800 }}>{a.titulo}</p>
                <p style={{ fontSize: 11.5, color: 'var(--tinta-media)', marginTop: 3 }}>
                  📍 {a.onde}
                </p>
                <div style={{ marginTop: 8 }}>
                  {a.estado === 'concluido' && <Etiqueta tom="verde">✓ Concluído</Etiqueta>}
                  {a.estado === 'agora' && <Etiqueta tom="amarela">● Acontecendo agora</Etiqueta>}
                  {a.estado === 'proximo' && <Etiqueta tom="marinha">Próximo</Etiqueta>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
