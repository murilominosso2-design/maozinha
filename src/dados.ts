// ─────────────────────────────────────────────────────────────────────────────
// OS DADOS DE MENTIRA
//
// Tudo que o protótipo mostra nasce aqui. Concentrado num arquivo só de
// propósito: quando isto virar app de verdade, este é o único arquivo que
// some, e todo o resto continua igual falando com uma API.
//
// Os nomes e números vieram das telas de referência dele — Eliziana Vieira,
// João Silva, Bom Jesus PB, R$ 50,00 de saldo, 4,9 de nota. Manter isso igual
// não é preguiça: é o que faz ele reconhecer o próprio produto na primeira
// olhada, em vez de ter que traduzir mentalmente.
// ─────────────────────────────────────────────────────────────────────────────

export type Categoria = {
  id: string
  nome: string
  icone: string
  aPartirDe: number
}

export const CATEGORIAS: Categoria[] = [
  { id: 'eletrica', nome: 'Elétrica', icone: '⚡', aPartirDe: 80 },
  { id: 'encanador', nome: 'Encanador', icone: '🚰', aPartirDe: 90 },
  { id: 'diarista', nome: 'Diarista', icone: '🧹', aPartirDe: 70 },
  { id: 'pintor', nome: 'Pintor', icone: '🎨', aPartirDe: 120 },
  { id: 'montador', nome: 'Montador', icone: '🔧', aPartirDe: 60 },
  { id: 'jardineiro', nome: 'Jardineiro', icone: '🌱', aPartirDe: 75 },
  { id: 'pedreiro', nome: 'Pedreiro', icone: '🧱', aPartirDe: 150 },
  { id: 'cuidador', nome: 'Cuidador', icone: '🫂', aPartirDe: 110 },
]

export type Profissional = {
  id: string
  nome: string
  categoria: string
  oficio: string
  nota: number
  avaliacoes: number
  servicosHoje: number
  aPartirDe: number
  distanciaKm: number
  verificado: boolean
  sobre: string
  experiencia: string
  foto: string
}

/// As fotos são iniciais em círculo, e não retratos de banco de imagem.
///
/// Rosto genérico de banco de imagem faz protótipo parecer template, e a
/// primeira pergunta de quem vê vira "quem é essa pessoa?" em vez de "como
/// funciona?". Inicial em círculo lê como espaço reservado e some da atenção.
export const PROFISSIONAIS: Profissional[] = [
  {
    id: 'joao', nome: 'João Silva', categoria: 'eletrica', oficio: 'Eletricista',
    nota: 4.9, avaliacoes: 128, servicosHoje: 12, aPartirDe: 80, distanciaKm: 1.2,
    verificado: true,
    sobre: 'Eletricista com mais de 8 anos de experiência. Faço instalações, manutenções e reparos elétricos com qualidade e segurança.',
    experiencia: '8 anos', foto: 'JS',
  },
  {
    id: 'maria', nome: 'Maria Santos', categoria: 'diarista', oficio: 'Diarista',
    nota: 4.8, avaliacoes: 96, servicosHoje: 8, aPartirDe: 70, distanciaKm: 2.4,
    verificado: true,
    sobre: 'Cuido da sua casa como se fosse a minha. Faxina completa, passadoria e organização.',
    experiencia: '5 anos', foto: 'MS',
  },
  {
    id: 'carlos', nome: 'Carlos Mendes', categoria: 'encanador', oficio: 'Encanador',
    nota: 4.7, avaliacoes: 64, servicosHoje: 5, aPartirDe: 90, distanciaKm: 3.1,
    verificado: true,
    sobre: 'Vazamento, desentupimento e instalação hidráulica. Atendo emergência no mesmo dia.',
    experiencia: '11 anos', foto: 'CM',
  },
  {
    id: 'ana', nome: 'Ana Beatriz', categoria: 'pintor', oficio: 'Pintora',
    nota: 5.0, avaliacoes: 41, servicosHoje: 3, aPartirDe: 120, distanciaKm: 4.6,
    verificado: true,
    sobre: 'Pintura residencial e comercial. Textura, massa corrida e acabamento fino.',
    experiencia: '6 anos', foto: 'AB',
  },
  {
    id: 'roberto', nome: 'Roberto Lima', categoria: 'montador', oficio: 'Montador',
    nota: 4.6, avaliacoes: 87, servicosHoje: 9, aPartirDe: 60, distanciaKm: 1.8,
    verificado: false,
    sobre: 'Monto e desmonto móveis de qualquer marca. Levo minhas ferramentas.',
    experiencia: '4 anos', foto: 'RL',
  },
  {
    id: 'josefa', nome: 'Josefa Alves', categoria: 'cuidador', oficio: 'Cuidadora',
    nota: 4.9, avaliacoes: 53, servicosHoje: 2, aPartirDe: 110, distanciaKm: 5.2,
    verificado: true,
    sobre: 'Cuidadora de idosos com formação técnica. Acompanhamento diurno e noturno.',
    experiencia: '9 anos', foto: 'JA',
  },
]

/// O ciclo de um serviço, da referência dele.
///
/// A ordem importa e é a espinha do produto: tudo que existe neste app serve
/// pra fazer estes seis passos acontecerem.
export const PASSOS = [
  { id: 'novo', titulo: 'Novo chamado', descricao: 'profissional recebeu um pedido' },
  { id: 'aceito', titulo: 'Profissional aceitou', descricao: 'ele deu uma mãozinha!' },
  { id: 'caminho', titulo: 'Chegando', descricao: 'sua mãozinha está a caminho' },
  { id: 'concluido', titulo: 'Serviço concluído', descricao: 'obrigado por confiar!' },
  { id: 'pago', titulo: 'Pagamento realizado', descricao: 'negócio fechado!' },
  { id: 'avaliado', titulo: 'Avalie sua mãozinha', descricao: 'sua opinião ajuda muito!' },
] as const

export type EstadoChamado = (typeof PASSOS)[number]['id']

export type Chamado = {
  id: string
  profissionalId: string
  categoria: string
  titulo: string
  endereco: string
  quando: string
  valor: number
  estado: EstadoChamado
  cancelado?: boolean
}

export const CHAMADOS: Chamado[] = [
  { id: 'c1', profissionalId: 'joao', categoria: 'eletrica',
    titulo: 'Trocar tomada da cozinha', endereco: 'Rua das Flores, 128',
    quando: 'hoje, 14:30', valor: 80, estado: 'caminho' },
  { id: 'c2', profissionalId: 'maria', categoria: 'diarista',
    titulo: 'Faxina completa', endereco: 'Rua das Flores, 128',
    quando: 'amanhã, 08:00', valor: 140, estado: 'aceito' },
  { id: 'c3', profissionalId: 'carlos', categoria: 'encanador',
    titulo: 'Vazamento na pia', endereco: 'Av. Central, 45',
    quando: '2 de agosto', valor: 120, estado: 'avaliado' },
  { id: 'c4', profissionalId: 'roberto', categoria: 'montador',
    titulo: 'Montar guarda-roupa', endereco: 'Rua das Flores, 128',
    quando: '28 de julho', valor: 60, estado: 'avaliado' },
  { id: 'c5', profissionalId: 'ana', categoria: 'pintor',
    titulo: 'Pintar quarto', endereco: 'Rua das Flores, 128',
    quando: '20 de julho', valor: 340, estado: 'novo', cancelado: true },
]

export const CLIENTE = {
  nome: 'Eliziana Vieira',
  iniciais: 'EV',
  cidade: 'Bom Jesus - PB',
  desde: '2024',
  saldo: 50,
  email: 'eliziana.vieira@email.com',
  telefone: '(83) 9 9123-4567',
  nascimento: '12/05/1992',
  enderecos: [
    { id: 'e1', apelido: 'Casa', linha: 'Rua das Flores, 128 — Centro', padrao: true },
    { id: 'e2', apelido: 'Trabalho', linha: 'Av. Central, 45 — Sala 12', padrao: false },
  ],
  pagamentos: [
    { id: 'p1', tipo: 'Cartão', descricao: 'Mastercard •••• 4218', padrao: true },
    { id: 'p2', tipo: 'PIX', descricao: 'CPF cadastrado', padrao: false },
    { id: 'p3', tipo: 'Saldo', descricao: 'R$ 50,00 disponível', padrao: false },
  ],
}

export const PRESTADOR = {
  nome: 'João Silva',
  iniciais: 'JS',
  oficio: 'Eletricista',
  cidade: 'Bom Jesus - PB',
  telefone: '(83) 9 8888-7777',
  email: 'joaosilva@email.com',
  verificado: true,
  nota: 4.9,
  avaliacoes: 128,
  ganhosSemana: 1250,
  servicosRealizados: 128,
  taxaConclusao: 98,
  experiencia: '8 anos',
  sobre: 'Eletricista com mais de 8 anos de experiência. Faço instalações, manutenções e reparos elétricos com qualidade e segurança.',
  servicos: ['Instalação elétrica', 'Troca de tomadas', 'Chuveiro', 'Quadro de disjuntores'],
  certificacoes: ['NR-10 — Segurança em eletricidade', 'Curso técnico em eletrotécnica'],
}

export type Mensagem = { de: 'eu' | 'ele'; texto: string; hora: string }

export type Conversa = {
  id: string
  comId: string
  ultima: string
  hora: string
  naoLidas: number
  mensagens: Mensagem[]
}

export const CONVERSAS: Conversa[] = [
  {
    id: 'v1', comId: 'joao', ultima: 'Estou saindo agora, chego em 15 minutos',
    hora: '14:12', naoLidas: 2,
    mensagens: [
      { de: 'eu', texto: 'Oi João! A tomada da cozinha parou de funcionar', hora: '13:40' },
      { de: 'ele', texto: 'Boa tarde! Consegue mandar uma foto?', hora: '13:44' },
      { de: 'eu', texto: 'Mandei agora', hora: '13:46' },
      { de: 'ele', texto: 'Já sei o que é. Consigo ir hoje às 14:30, pode ser?', hora: '13:52' },
      { de: 'eu', texto: 'Perfeito!', hora: '13:55' },
      { de: 'ele', texto: 'Estou saindo agora, chego em 15 minutos', hora: '14:12' },
    ],
  },
  {
    id: 'v2', comId: 'maria', ultima: 'Combinado, até amanhã!',
    hora: 'ontem', naoLidas: 0,
    mensagens: [
      { de: 'eu', texto: 'Maria, consegue vir amanhã de manhã?', hora: '18:20' },
      { de: 'ele', texto: 'Consigo sim! 8h está bom?', hora: '18:31' },
      { de: 'eu', texto: 'Ótimo', hora: '18:33' },
      { de: 'ele', texto: 'Combinado, até amanhã!', hora: '18:34' },
    ],
  },
]

export type Avaliacao = {
  id: string
  autor: string
  iniciais: string
  nota: number
  quando: string
  texto: string
}

export const AVALIACOES: Avaliacao[] = [
  { id: 'a1', autor: 'Eliziana V.', iniciais: 'EV', nota: 5, quando: 'há 3 dias',
    texto: 'Chegou no horário, resolveu rápido e ainda explicou o que tinha acontecido. Recomendo demais.' },
  { id: 'a2', autor: 'Pedro M.', iniciais: 'PM', nota: 5, quando: 'há 1 semana',
    texto: 'Profissional de verdade. Preço justo e trabalho limpo.' },
  { id: 'a3', autor: 'Luciana A.', iniciais: 'LA', nota: 4, quando: 'há 2 semanas',
    texto: 'Bom serviço, só demorou um pouco pra chegar.' },
]

/// A agenda do prestador.
export const AGENDA = [
  { id: 'g1', hora: '08:00', titulo: 'Instalação de chuveiro', onde: 'Rua do Sol, 90', estado: 'concluido' },
  { id: 'g2', hora: '10:30', titulo: 'Troca de disjuntor', onde: 'Av. Central, 45', estado: 'concluido' },
  { id: 'g3', hora: '14:30', titulo: 'Trocar tomada da cozinha', onde: 'Rua das Flores, 128', estado: 'agora' },
  { id: 'g4', hora: '16:00', titulo: 'Orçamento de instalação', onde: 'Rua Nova, 12', estado: 'proximo' },
]

export const EXTRATO = [
  { id: 'x1', descricao: 'Troca de disjuntor', quando: 'hoje, 10:30', valor: 120 },
  { id: 'x2', descricao: 'Instalação de chuveiro', quando: 'hoje, 08:00', valor: 90 },
  { id: 'x3', descricao: 'Saque para conta', quando: 'ontem', valor: -800 },
  { id: 'x4', descricao: 'Reparo em quadro elétrico', quando: 'ontem, 15:20', valor: 260 },
  { id: 'x5', descricao: 'Troca de tomadas', quando: '5 de agosto', valor: 80 },
]

export const dinheiro = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export const acharProfissional = (id: string) =>
  PROFISSIONAIS.find((p) => p.id === id) ?? PROFISSIONAIS[0]

export const acharCategoria = (id: string) =>
  CATEGORIAS.find((c) => c.id === id) ?? CATEGORIAS[0]
