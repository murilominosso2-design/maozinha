# mãozinha

Marketplace de serviços com dois lados: quem precisa de uma mãozinha e quem
oferece. "Precisa de uma mãozinha?"

O Murilo trouxe a identidade pronta, em três telas de referência que estão em
`docs/marca/`. Elas mandam mais que qualquer opinião de design: quando algo
aqui contradisser as imagens, as imagens vencem.

## A marca, e ela não se negocia

| | |
|---|---|
| amarelo | `#FFC107` — otimismo, energia, ajuda; chama atenção |
| azul-marinho | `#0F2D52` — confiança, segurança, profissionalismo |
| tipografia | Manrope Bold |
| personalidade | amigável, confiável, ágil, humana, próxima |

O amarelo é o lado do CLIENTE, o azul-marinho é o lado do PRESTADOR. Isso
aparece em todas as telas de referência e é o que deixa óbvio de que lado da
plataforma a pessoa está, sem precisar ler.

A marca é uma mão acenando com rosto. O tom é humano e direto, nunca corporativo
— "sua mãozinha está a caminho", não "seu prestador foi designado".

## Os dois lados

**Cliente** — busca por categoria (elétrica, encanador, diarista, pintor,
montador, jardineiro, pedreiro, cuidador), vê profissionais perto com nota e
preço a partir de, pede, paga, avalia. Abas: Início, Chamados, Mensagens,
Perfil. Tem saldo Mãozinha, endereços, formas de pagamento, favoritos.

**Prestador** — perfil verificado com documento e CPF, liga e desliga a
disponibilidade, agenda, carteira e extrato, desempenho (serviços realizados,
taxa de conclusão, nota média). Abas: Início, Chamados, Agenda, Mensagens,
Perfil.

## O ciclo de um serviço

Novo chamado → profissional aceita → está a caminho → serviço concluído →
pagamento → avaliação. Está desenhado em `docs/marca/identidade.png` e é a
espinha do produto: tudo que se construir aqui serve pra fazer esse ciclo
acontecer.

## Segurança antes de design

Mesma regra do `mercadolivre-wise`, e pelo mesmo motivo, que aqui pesa mais:
isto mexe com CPF, documento, endereço de casa, cartão e PIX. Vazamento aqui
não custa tempo, custa a vida financeira de gente real.

Nada de credencial em código ou em repositório. Dado sensível não vai pra log.
Antes de qualquer tela bonita, o caminho de dados tem que estar certo.

## Como se trabalha aqui

Vale tudo do `~/Projects/nosso-studio/CLAUDE.md` — como decidir, como escrever,
verificar antes de afirmar. E o método: `superpowers:brainstorming` antes de
código, plano depois, time pra frente grande.

O projeto ainda não tem arquitetura escolhida. Nada de framework, banco ou
serviço decidido até a especificação existir em `docs/superpowers/specs/`.
