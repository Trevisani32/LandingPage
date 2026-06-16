# Entrega: pausa e explicacao nos cards de habilidades

Data: 2026-06-16

## O que foi implementado

- Pausa do carrossel de habilidades ao passar o mouse sobre a area ou focar um card.
- Adicao de descricoes para cada habilidade no array `skills`.
- Criacao de um pequeno card explicativo dentro de cada card de habilidade.
- Exibicao da explicacao apos 1 segundo de hover ou foco.
- Suporte a navegacao por teclado usando `tabIndex`.

## Arquivos alterados

- `src/App.jsx`
- `src/App.css`
- `anotacoes/2026-06-16/14-pausa-tooltip-habilidades.md`

## Como funciona

- Cada item de `skills` agora possui `name`, `category` e `description`.
- O card renderiza a descricao dentro de um elemento com classe `skill-tooltip`.
- A regra `.skills-carousel:hover .skills-track` pausa a animacao com `animation-play-state: paused`.
- A regra `.skills-carousel:focus-within .skills-track` tambem pausa quando um card recebe foco pelo teclado.
- O overlay fica invisivel por padrao e aparece com `opacity` e `visibility`.
- O `transition-delay: 1s` faz a explicacao aparecer apenas depois de 1 segundo.

## Por que foi feito assim

- Pausar o carrossel melhora a usabilidade, porque o usuario consegue ler o card sem movimento.
- Mostrar a explicacao no proprio card evita problemas de recorte causados pelo `overflow` do carrossel.
- Usar CSS para pausa e tooltip evita adicionar estado JavaScript desnecessario.
- O foco por teclado melhora acessibilidade e permite testar a interacao sem mouse.

## Conceitos aprendidos

- Pausa de animacao com `animation-play-state`.
- Interacoes com `:hover`, `:focus-visible` e `:focus-within`.
- Atraso visual com `transition-delay`.
- Overlay absoluto dentro de um card.
- Acessibilidade com `tabIndex` e suporte a teclado.

## Alternativas possiveis

- Usar JavaScript com `setTimeout` para controlar o atraso do tooltip.
- Criar um tooltip externo posicionado fora do card.
- Abrir um modal ou popover com descricao da habilidade.
- Pausar apenas a linha do card em vez de pausar as duas linhas.

## Melhorias futuras

- Adicionar icones nas habilidades.
- Criar um componente `SkillCard`.
- Ajustar textos das descricoes para ficarem mais pessoais.
- Criar pausa apenas por linha caso o usuario prefira manter a outra linha em movimento.
