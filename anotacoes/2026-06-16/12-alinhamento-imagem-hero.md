# Entrega: alinhamento da imagem do hero

Data: 2026-06-16

## O que foi implementado

- Ajuste do card visual do hero para usar proporcao quadrada com `aspect-ratio`.
- Remocao da altura minima fixa do card da imagem.
- Ajuste da imagem para preencher todo o card com `width: 100%`, `height: 100%` e `object-fit: cover`.
- Adicao de `overflow: hidden` no card para manter bordas alinhadas.

## Arquivos alterados

- `src/App.css`
- `anotacoes/2026-06-16/12-alinhamento-imagem-hero.md`

## Como funciona

- A classe `hero-visual` agora define um espaco quadrado usando `aspect-ratio: 1`.
- O `overflow: hidden` impede que a imagem ultrapasse as bordas do card.
- A imagem ocupa toda a largura e altura do card.
- O `object-fit: cover` faz a imagem preencher o espaco mantendo proporcao.

## Por que foi feito assim

- A imagem gerada ja possui um fundo quadrado proprio.
- Antes, o card externo adicionava uma segunda area atras da imagem, criando a sensacao de desalinhamento.
- Fazer a imagem preencher o card elimina a diferenca entre o fundo da imagem e o fundo do container.
- A proporcao quadrada combina com o formato original do asset.

## Conceitos aprendidos

- Controle de proporcao com `aspect-ratio`.
- Encaixe de imagens com `object-fit`.
- Uso de `overflow: hidden` para respeitar bordas arredondadas.
- Diferenca entre imagem como conteudo e imagem como preenchimento de um container.

## Alternativas possiveis

- Remover completamente o card externo e deixar apenas a imagem.
- Gerar uma imagem com fundo transparente.
- Usar a imagem como `background-image` do card.
- Editar a imagem para remover o fundo interno.

## Melhorias futuras

- Testar o encaixe em telas menores.
- Gerar uma versao WebP mais leve.
- Avaliar se vale remover o `drop-shadow` caso ele fique pouco perceptivel com a imagem preenchendo o card.
