# mãozinha — o app inteiro, só o visual

7 de agosto de 2026

## O que é

Protótipo visual navegável do app mãozinha, os dois lados, feito pra celular.
Sem back-end, sem login, sem pagamento de verdade. Todo dado é de mentira e
mora no próprio código.

Pedido dele, com estas palavras: "faça só visual, não precisa ser funcional,
pode escrever ele todo da forma que você entendeu, não precisa de página de
login, e você faz no estilo app, otimiza mais pra mobile".

## O que fica de fora, e por quê

Login e cadastro. Ele cortou, e faz sentido: são as telas que menos ensinam
sobre o produto e as que mais custam. Sem elas, entra-se direto no app.

Back-end, banco, pagamento real, geolocalização real, chat real. Isto é um
protótipo pra olhar e navegar, não um sistema. Cada um desses vira projeto
próprio depois.

## A marca

Vem pronta das três telas em `docs/marca/`, e elas mandam mais que qualquer
opinião de design.

    amarelo        #FFC107   o lado do CLIENTE
    azul-marinho   #0F2D52   o lado do PRESTADOR
    tipografia     Manrope
    tom            humano e direto, nunca corporativo

A cor diz de que lado você está sem precisar ler. É a decisão de design mais
importante do produto e já estava tomada nas referências dele.

## Como se navega sem login

Como não há login, precisa existir um jeito de ver os dois lados. Um seletor
discreto no topo, "cliente / prestador", que troca o app inteiro — cor, abas e
telas. Nada de menu escondido: quem abre isso quer ver os dois em dez segundos.

## As telas

**Cliente** (abas: Início, Chamados, Mensagens, Perfil)

1. Início — saudação, busca, oito categorias, profissionais perto de você
2. Categoria — lista de profissionais com nota, serviços feitos e preço a partir de
3. Profissional — foto, verificação, avaliações, serviços, botão de chamar
4. Novo chamado — serviço, endereço, descrição, quando
5. Chamados — em andamento, agendados, concluídos, cancelados
6. Acompanhamento — o ciclo do chamado, passo a passo
7. Mensagens — lista e conversa
8. Perfil — saldo, endereços, formas de pagamento, favoritos, avaliações
9. Avaliação — estrelas e comentário

**Prestador** (abas: Início, Chamados, Agenda, Mensagens, Perfil)

10. Início — disponível ou não, ganhos do dia, chamados esperando
11. Chamados — novos, aceitos, concluídos
12. Agenda — o dia e a semana
13. Carteira — saldo, extrato, saque
14. Perfil — verificação, desempenho, meus serviços, certificações

## O ciclo do chamado

Está desenhado na terceira referência e é a espinha do produto:

    novo chamado → profissional aceitou → está a caminho →
    serviço concluído → pagamento → avaliação

O protótipo mostra esse ciclo inteiro na tela de acompanhamento, com os passos
que já aconteceram acesos e os que faltam apagados.

## Arquitetura

Vite, React e TypeScript. É o que já roda nesta casa e o que compila sem
surpresa; trazer framework novo pra um protótipo visual seria pagar
aprendizado sem receber nada em troca.

Navegação própria, sem biblioteca de rotas. São quinze telas num protótipo sem
URL pra compartilhar — uma máquina de estados de trinta linhas resolve, e
qualquer roteador seria dependência maior que o problema.

Dados de mentira num arquivo só, `src/dados.ts`. Concentrados de propósito:
quando isto virar app de verdade, é o único arquivo que troca de lugar.

Estrutura em três pastas: `base/` pro que é da marca (cores, tipografia, botão,
cartão), `cliente/` e `prestador/` pras telas de cada lado. As duas últimas não
se tocam, o que permite construí-las em paralelo sem uma apagar a outra.

## Mobile primeiro, de verdade

Largura de celular como padrão, não como adaptação. No desktop o app aparece
dentro de uma moldura de telefone centralizada, porque um app de celular
esticado em mil e quatrocentos pixels não mostra o que ele é.

Alvos de toque de no mínimo 44 pixels. Barra de abas fixa embaixo, ao alcance
do polegar. Rolagem vertical, sem gesto escondido.

## Como se sabe que ficou pronto

Dá pra abrir no celular, andar pelos dois lados sem beco sem saída, e chegar do
início à avaliação passando pelo ciclo inteiro. Nenhuma tela com texto de
enchimento ou botão que não leva a lugar nenhum: no protótipo visual, botão
morto é mentira sobre o produto.
