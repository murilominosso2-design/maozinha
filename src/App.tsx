import { useState } from 'react'
import { Cliente } from './cliente/Cliente'
import { Prestador } from './prestador/Prestador'

// ─────────────────────────────────────────────────────────────────────────────
// O APP — dois lados no mesmo protótipo.
//
// Sem login, corte dele. Então o seletor lá em cima é o que substitui a porta
// de entrada: em vez de escolher quem você é uma vez e ficar preso, você troca
// de lado a qualquer momento e vê o mesmo pedido pelos dois ângulos.
//
// Isso é melhor que o login pro que este protótipo serve. Quem abre isto está
// avaliando o produto, e a coisa mais reveladora que existe é ver o chamado
// sair do celular do cliente e aparecer no do prestador.
// ─────────────────────────────────────────────────────────────────────────────

export type Lado = 'cliente' | 'prestador'

export function App() {
  const [lado, setLado] = useState<Lado>('cliente')

  return (
    <div className="moldura">
      <div className="aparelho">
        {lado === 'cliente' ? <Cliente /> : <Prestador />}
      </div>

      <div className="seletor" role="tablist">
        <button className={lado === 'cliente' ? 'ativo' : ''}
                onClick={() => setLado('cliente')}>CLIENTE</button>
        <button className={lado === 'prestador' ? 'ativo' : ''}
                onClick={() => setLado('prestador')}>PRESTADOR</button>
      </div>
    </div>
  )
}
