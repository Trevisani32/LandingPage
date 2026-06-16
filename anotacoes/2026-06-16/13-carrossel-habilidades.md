# Entrega: carrossel de habilidades em linhas alternadas

Data: 2026-06-16

## O que foi implementado

- Transformacao da secao de habilidades em um carrossel horizontal.
- Divisao das habilidades em duas linhas usando o array `skillRows`.
- Animacao da primeira linha em um sentido.
- Animacao da segunda linha no sentido oposto.
- Duplicacao visual dos itens de cada linha para criar movimento continuo.
- Ajuste para desativar animacoes quando o usuario prefere movimento reduzido.

## Arquivos alterados

- `src/App.jsx`
- `src/App.css`
- `anotacoes/2026-06-16/13-carrossel-habilidades.md`

## Como funciona

- O array `skillRows` divide as habilidades em duas listas.
- Cada linha renderiza os itens originais e uma copia deles.
- A copia permite que a animacao pareca infinita, sem buracos no final do movimento.
- A classe `skills-track` usa `display: flex` para alinhar os cards lado a lado.
- A animacao `skills-marquee` move a trilha horizontalmente.
- A classe `skills-row-reverse` inverte o sentido da animacao na segunda linha.
- Os cards duplicados recebem `aria-hidden` para nao serem lidos duas vezes por tecnologias assistivas.

## Por que foi feito assim

- O carrossel deixa a secao de habilidades mais dinamica e moderna.
- Usar CSS para animacao evita adicionar JavaScript desnecessario.
- Linhas em sentidos opostos criam movimento visual sem depender de interacao.
- A duplicacao dos itens e uma tecnica comum para criar marquee continuo.
- Respeitar `prefers-reduced-motion` melhora acessibilidade.

## Conceitos aprendidos

- Divisao de arrays com `filter`.
- Renderizacao de listas aninhadas com `map`.
- Animacao horizontal com `@keyframes`.
- Movimento continuo usando itens duplicados.
- Acessibilidade com `aria-hidden`.
- Uso de `mask-image` para suavizar as bordas do carrossel.

## Alternativas possiveis

- Criar um carrossel controlado por botoes com JavaScript.
- Usar uma biblioteca de carousel.
- Manter a grade estatica para maior simplicidade.
- Criar tres linhas menores em vez de duas.

## Melhorias futuras

- Adicionar pausa no hover.
- Ajustar velocidade conforme o tamanho da tela.
- Separar habilidades por categoria antes de animar.
- Criar componente `SkillsCarousel` quando a aplicacao for componentizada.
