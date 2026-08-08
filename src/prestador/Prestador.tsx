import { useState } from 'react'
import { Abas } from '../base/pecas'
import { InicioPrestador } from './InicioPrestador'
import { ChamadosPrestador } from './ChamadosPrestador'
import { Agenda } from './Agenda'
import { Carteira } from './Carteira'
import { PerfilPrestador } from './PerfilPrestador'
import { Mensagens } from '../cliente/Mensagens'
import { Conversa } from '../cliente/Conversa'

// ─────────────────────────────────────────────────────────────────────────────
// O LADO DO PRESTADOR.
//
// Mesma pilha do cliente, abas diferentes: aqui entra Agenda no lugar de
// Favoritos, porque o prestador vive do calendário e o cliente não.
//
// Mensagens e conversa vêm do outro lado de propósito. Uma conversa é a mesma
// coisa vista dos dois lados — reescrever daria duas telas parecidas que
// divergem no primeiro conserto feito só numa delas.
// ─────────────────────────────────────────────────────────────────────────────

type Onde =
  | { tela: 'inicio' }
  | { tela: 'chamados' }
  | { tela: 'agenda' }
  | { tela: 'mensagens' }
  | { tela: 'perfil' }
  | { tela: 'carteira' }
  | { tela: 'conversa'; conversaId: string }

const ABAS = [
  { id: 'inicio', icone: '🏠', rotulo: 'Início' },
  { id: 'chamados', icone: '🔔', rotulo: 'Chamados', selo: 3 },
  { id: 'agenda', icone: '📅', rotulo: 'Agenda' },
  { id: 'mensagens', icone: '💬', rotulo: 'Mensagens', selo: 2 },
  { id: 'perfil', icone: '👤', rotulo: 'Perfil' },
]

export function Prestador() {
  const [pilha, setPilha] = useState<Onde[]>([{ tela: 'inicio' }])
  const onde = pilha[pilha.length - 1]

  const ir = (o: Onde) => setPilha((p) => [...p, o])
  const voltar = () => setPilha((p) => (p.length > 1 ? p.slice(0, -1) : p))
  const trocarAba = (id: string) => setPilha([{ tela: id } as Onde])

  const abaAtual = ['inicio', 'chamados', 'agenda', 'mensagens', 'perfil'].includes(onde.tela)
    ? onde.tela
    : pilha[0].tela

  return (
    <>
      {onde.tela === 'inicio' && (
        <InicioPrestador
          aoVerChamados={() => trocarAba('chamados')}
          aoAbrirCarteira={() => ir({ tela: 'carteira' })}
        />
      )}
      {onde.tela === 'chamados' && <ChamadosPrestador />}
      {onde.tela === 'agenda' && <Agenda />}
      {onde.tela === 'carteira' && <Carteira aoVoltar={voltar} />}
      {onde.tela === 'mensagens' && (
        <Mensagens aoAbrir={(id) => ir({ tela: 'conversa', conversaId: id })} />
      )}
      {onde.tela === 'conversa' && (
        <Conversa conversaId={onde.conversaId} aoVoltar={voltar} />
      )}
      {onde.tela === 'perfil' && (
        <PerfilPrestador aoAbrirCarteira={() => ir({ tela: 'carteira' })} />
      )}

      <Abas abas={ABAS} atual={abaAtual} aoTrocar={trocarAba} escura />
    </>
  )
}
