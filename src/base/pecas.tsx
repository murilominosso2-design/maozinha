import type { ReactNode } from 'react'

// ─────────────────────────────────────────────────────────────────────────────
// AS PEÇAS — o que os dois lados dividem.
//
// Só entra aqui o que aparece nos DOIS lados do app. Uma peça usada num lado
// só mora na pasta daquele lado, senão esta vira o depósito onde tudo cabe, e
// aí ninguém mais sabe o que pode mudar sem quebrar o outro lado.
// ─────────────────────────────────────────────────────────────────────────────

export function Cabecalho({ titulo, aoVoltar, direita, claro }: {
  titulo: string
  aoVoltar?: () => void
  direita?: ReactNode
  claro?: boolean
}) {
  return (
    <header className="cabecalho">
      {aoVoltar && (
        <button className="voltar" onClick={aoVoltar} aria-label="Voltar">‹</button>
      )}
      <h1 style={claro ? { color: '#fff' } : undefined}>{titulo}</h1>
      {direita && <div className="direita">{direita}</div>}
    </header>
  )
}

export type Aba = { id: string; icone: string; rotulo: string; selo?: number }

export function Abas({ abas, atual, aoTrocar, escura }: {
  abas: Aba[]
  atual: string
  aoTrocar: (id: string) => void
  escura?: boolean
}) {
  return (
    <nav className={`abas ${escura ? 'escura' : ''}`}>
      {abas.map((a) => (
        <button key={a.id}
                className={`aba ${a.id === atual ? 'ativa' : ''}`}
                onClick={() => aoTrocar(a.id)}>
          <span className="icone">{a.icone}</span>
          <span className="rotulo">{a.rotulo}</span>
          {!!a.selo && <span className="selo">{a.selo}</span>}
        </button>
      ))}
    </nav>
  )
}

export function Avatar({ iniciais, tamanho = 44, cor }: {
  iniciais: string; tamanho?: number; cor?: string
}) {
  return (
    <span className="avatar"
          style={{
            width: tamanho, height: tamanho,
            fontSize: tamanho * 0.36,
            background: cor,
          }}>
      {iniciais}
    </span>
  )
}

/// A nota, do jeito que aparece nas referências: uma estrela, o número, e
/// quantas avaliações entre parênteses. Repetir cinco estrelas ocuparia três
/// vezes o espaço pra dizer a mesma coisa com menos precisão.
export function Estrelas({ nota, quantas }: { nota: number; quantas?: number }) {
  return (
    <span className="estrelas">
      <span aria-hidden>★</span>
      <span className="nota">{nota.toFixed(1).replace('.', ',')}</span>
      {quantas != null && <span className="quantas">({quantas})</span>}
    </span>
  )
}

export function Etiqueta({ children, tom = 'marinha' }: {
  children: ReactNode
  tom?: 'verde' | 'amarela' | 'marinha' | 'vermelha'
}) {
  return <span className={`etiqueta ${tom}`}>{children}</span>
}

export function Botao({ children, tom = 'principal', aoTocar }: {
  children: ReactNode
  tom?: 'principal' | 'amarelo' | 'vazio' | 'fantasma'
  aoTocar?: () => void
}) {
  return <button className={`botao ${tom}`} onClick={aoTocar}>{children}</button>
}

export function TituloSecao({ children, link, aoTocarLink }: {
  children: ReactNode; link?: string; aoTocarLink?: () => void
}) {
  return (
    <h2 className="titulo-secao">
      <span>{children}</span>
      {link && <button className="link" onClick={aoTocarLink}>{link}</button>}
    </h2>
  )
}

export function VazioDeTudo({ desenho, texto }: { desenho: string; texto: string }) {
  return (
    <div className="vazio-de-tudo">
      <div className="desenho" aria-hidden>{desenho}</div>
      <p>{texto}</p>
    </div>
  )
}

/// A mãozinha da marca, desenhada e não em imagem.
///
/// Vetor porque ela aparece em cinco tamanhos diferentes pelo app — do ícone
/// da aba ao logotipo da abertura — e um PNG que serve pra um deles fica
/// borrado ou pesado nos outros.
export function Mao({ tamanho = 40, cor = '#0F2D52' }: { tamanho?: number; cor?: string }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 64 64" fill="none" aria-hidden>
      <path
        d="M20 30V16a4 4 0 1 1 8 0v12M28 28V13a4 4 0 1 1 8 0v15M36 28V16a4 4 0 1 1 8 0v14M44 30v-8a4 4 0 1 1 8 0v18c0 10-7 18-17 18s-17-7-17-15c0-3 1-5 3-6"
        stroke={cor} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"
        fill="none"
      />
      <circle cx="27" cy="44" r="1.9" fill={cor} />
      <circle cx="38" cy="44" r="1.9" fill={cor} />
      <path d="M28 50c2 2 6 2 8 0" stroke={cor} strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  )
}
