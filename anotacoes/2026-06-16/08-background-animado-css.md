# Entrega: background animado com CSS

Data: 2026-06-16

## O que foi implementado

- Criacao de uma camada visual fixa chamada `animated-background`.
- Adicao de grid sutil no fundo da pagina.
- Adicao de faixas de luz animadas usando gradientes CSS.
- Ajuste de header e cards para usarem fundo translúcido com blur.
- Criacao de contexto de empilhamento no `#root` com `isolation: isolate`.
- Inclusao de regra para respeitar `prefers-reduced-motion`.

## Arquivos alterados

- `src/App.jsx`
- `src/App.css`
- `src/index.css`
- `anotacoes/2026-06-16/08-background-animado-css.md`

## Como funciona

- A `div` com classe `animated-background` fica fixa atras de todo o conteudo.
- O `#root` usa `isolation: isolate` para manter o fundo animado dentro do contexto visual da aplicacao.
- O `z-index: -1` posiciona essa camada no fundo da pagina.
- O `background` combina linhas de grid, gradientes diagonais e a cor base.
- A animacao `background-pan` desloca lentamente as posicoes dos backgrounds.
- O pseudo-elemento `::before` cria faixas de luz suaves que se movem com `light-sweep`.
- O pseudo-elemento `::after` escurece a parte inferior para manter contraste e legibilidade.
- A media query `prefers-reduced-motion` desliga a animacao para usuarios que preferem menos movimento.

## Por que foi feito assim

- A pagina precisava ficar mais moderna e menos estatica sem adicionar bibliotecas.
- CSS puro mantem o projeto leve e mais facil de estudar.
- Um fundo tecnico com grid combina com portfolio de desenvolvedor.
- A animacao lenta cria movimento sem distrair do conteudo principal.
- Respeitar `prefers-reduced-motion` melhora acessibilidade.

## Conceitos aprendidos

- Camadas fixas com `position: fixed`.
- Uso de `z-index` para organizar profundidade visual.
- Pseudo-elementos `::before` e `::after`.
- Gradientes CSS combinados.
- Animacoes com `@keyframes`.
- Acessibilidade com `prefers-reduced-motion`.
- Efeito glass com `backdrop-filter`.

## Alternativas possiveis

- Usar canvas para animacoes mais complexas.
- Usar Three.js para criar um fundo 3D.
- Usar uma biblioteca de particulas.
- Manter o fundo completamente estatico para máxima simplicidade.

## Melhorias futuras

- Testar visualmente a intensidade da animacao no navegador.
- Ajustar opacidade se o fundo competir com o texto.
- Criar variaveis CSS para controlar velocidade e intensidade da animacao.
- Adicionar estados de foco visiveis para melhorar navegacao por teclado.
