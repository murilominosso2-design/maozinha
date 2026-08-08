import { useState } from 'react'
import { acharProfissional } from '../dados'
import { Avatar, Botao, Cabecalho } from '../base/pecas'

const ELOGIOS = ['Pontual', 'Caprichoso', 'Educado', 'Preço justo', 'Explicou tudo', 'Limpou depois']

/// A avaliação, último passo do ciclo.
///
/// Cinco estrelas grandes e elogios em etiqueta, em vez de campo de texto como
/// obrigação. Quase ninguém escreve comentário no celular depois de um serviço
/// — mas quase todo mundo toca em duas etiquetas. O texto fica opcional, pra
/// quem tem algo a dizer.
export function Avaliar({ aoVoltar, aoEnviar }: { aoVoltar: () => void; aoEnviar: () => void }) {
  const p = acharProfissional('joao')
  const [nota, setNota] = useState(5)
  const [marcados, setMarcados] = useState<string[]>(['Pontual'])

  const alternar = (e: string) =>
    setMarcados((m) => (m.includes(e) ? m.filter((x) => x !== e) : [...m, e]))

  return (
    <div className="tela">
      <Cabecalho titulo="Avaliar" aoVoltar={aoVoltar} />

      <div className="rolo" style={{ textAlign: 'center' }}>
        <div className="surge" style={{ paddingTop: 8 }}>
          <Avatar iniciais={p.foto} tamanho={72} />
          <h2 style={{ fontSize: 18, fontWeight: 800, marginTop: 10 }}>
            Como foi com {p.nome.split(' ')[0]}?
          </h2>
          <p style={{ fontSize: 13, color: 'var(--tinta-media)', marginTop: 4 }}>
            Sua opinião ajuda muito!
          </p>
        </div>

        <div className="estrelas-grandes surge-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n}
                    className={n <= nota ? 'cheia' : ''}
                    onClick={() => setNota(n)}
                    aria-label={`${n} estrelas`}>★</button>
          ))}
        </div>

        <div className="elogios surge-3">
          {ELOGIOS.map((e) => (
            <button key={e}
                    className={`elogio ${marcados.includes(e) ? 'marcado' : ''}`}
                    onClick={() => alternar(e)}>
              {e}
            </button>
          ))}
        </div>

        <textarea className="campo" style={{ marginTop: 16, textAlign: 'left' }}
                  placeholder="Quer contar mais alguma coisa? (opcional)" />
      </div>

      <div className="barra-de-acao">
        <Botao tom="amarelo" aoTocar={aoEnviar}>Enviar avaliação</Botao>
      </div>
    </div>
  )
}
