import { useState } from 'react'
import { Abas } from '../base/pecas'
import { Inicio } from './Inicio'
import { ListaDeProfissionais } from './ListaDeProfissionais'
import { PerfilDoProfissional } from './PerfilDoProfissional'
import { NovoChamado } from './NovoChamado'
import { Chamados } from './Chamados'
import { Acompanhamento } from './Acompanhamento'
import { Mensagens } from './Mensagens'
import { Conversa } from './Conversa'
import { Perfil } from './Perfil'
import { Avaliar } from './Avaliar'

// ─────────────────────────────────────────────────────────────────────────────
// O LADO DO CLIENTE.
//
// A navegação é uma pilha, e não um roteador. São nove telas num protótipo sem
// URL pra compartilhar — uma pilha de trinta linhas resolve, e qualquer
// biblioteca de rotas seria dependência maior que o problema que ela resolve.
//
// A pilha existe pra que o botão de voltar signifique "de onde eu vim" e não
// "a aba anterior". Num app de serviço você entra fundo — categoria, depois
// profissional, depois o pedido — e voltar tem que desfazer exatamente esses
// passos, na ordem.
// ─────────────────────────────────────────────────────────────────────────────

type Onde =
  | { tela: 'inicio' }
  | { tela: 'chamados' }
  | { tela: 'mensagens' }
  | { tela: 'perfil' }
  | { tela: 'categoria'; categoriaId: string }
  | { tela: 'profissional'; profissionalId: string }
  | { tela: 'novo'; profissionalId: string }
  | { tela: 'acompanhar'; chamadoId: string }
  | { tela: 'conversa'; conversaId: string }
  | { tela: 'avaliar'; chamadoId: string }

const ABAS = [
  { id: 'inicio', icone: '🏠', rotulo: 'Início' },
  { id: 'chamados', icone: '📋', rotulo: 'Chamados' },
  { id: 'mensagens', icone: '💬', rotulo: 'Mensagens', selo: 2 },
  { id: 'perfil', icone: '👤', rotulo: 'Perfil' },
]

export function Cliente() {
  const [pilha, setPilha] = useState<Onde[]>([{ tela: 'inicio' }])
  const onde = pilha[pilha.length - 1]

  const ir = (o: Onde) => setPilha((p) => [...p, o])
  const voltar = () => setPilha((p) => (p.length > 1 ? p.slice(0, -1) : p))
  /// Tocar numa aba zera a pilha: aba é lugar, não passo. Empilhar por cima
  /// faria o botão de voltar percorrer a história inteira de navegação, que é
  /// exatamente o que ninguém espera de uma barra de abas.
  const trocarAba = (id: string) => setPilha([{ tela: id } as Onde])

  const abaAtual = ['inicio', 'chamados', 'mensagens', 'perfil'].includes(onde.tela)
    ? onde.tela
    : pilha[0].tela

  return (
    <>
      {onde.tela === 'inicio' && (
        <Inicio
          aoAbrirCategoria={(id) => ir({ tela: 'categoria', categoriaId: id })}
          aoAbrirProfissional={(id) => ir({ tela: 'profissional', profissionalId: id })}
          aoAcompanhar={(id) => ir({ tela: 'acompanhar', chamadoId: id })}
        />
      )}

      {onde.tela === 'categoria' && (
        <ListaDeProfissionais
          categoriaId={onde.categoriaId}
          aoVoltar={voltar}
          aoAbrirProfissional={(id) => ir({ tela: 'profissional', profissionalId: id })}
        />
      )}

      {onde.tela === 'profissional' && (
        <PerfilDoProfissional
          profissionalId={onde.profissionalId}
          aoVoltar={voltar}
          aoChamar={() => ir({ tela: 'novo', profissionalId: onde.profissionalId })}
          aoConversar={() => ir({ tela: 'conversa', conversaId: 'v1' })}
        />
      )}

      {onde.tela === 'novo' && (
        <NovoChamado
          profissionalId={onde.profissionalId}
          aoVoltar={voltar}
          aoConfirmar={() => setPilha([{ tela: 'chamados' }, { tela: 'acompanhar', chamadoId: 'c1' }])}
        />
      )}

      {onde.tela === 'chamados' && (
        <Chamados aoAbrir={(id) => ir({ tela: 'acompanhar', chamadoId: id })} />
      )}

      {onde.tela === 'acompanhar' && (
        <Acompanhamento
          chamadoId={onde.chamadoId}
          aoVoltar={voltar}
          aoConversar={() => ir({ tela: 'conversa', conversaId: 'v1' })}
          aoAvaliar={() => ir({ tela: 'avaliar', chamadoId: onde.chamadoId })}
        />
      )}

      {onde.tela === 'avaliar' && (
        <Avaliar aoVoltar={voltar} aoEnviar={() => setPilha([{ tela: 'inicio' }])} />
      )}

      {onde.tela === 'mensagens' && (
        <Mensagens aoAbrir={(id) => ir({ tela: 'conversa', conversaId: id })} />
      )}

      {onde.tela === 'conversa' && (
        <Conversa conversaId={onde.conversaId} aoVoltar={voltar} />
      )}

      {onde.tela === 'perfil' && <Perfil />}

      <Abas abas={ABAS} atual={abaAtual} aoTrocar={trocarAba} />
    </>
  )
}
