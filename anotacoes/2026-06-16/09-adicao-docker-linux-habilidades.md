# Entrega: adicao de Docker e Linux nas habilidades

Data: 2026-06-16

## O que foi implementado

- Adicao de `Docker` na lista de habilidades.
- Adicao de `Linux` na lista de habilidades.

## Arquivos alterados

- `src/App.jsx`
- `anotacoes/2026-06-16/09-adicao-docker-linux-habilidades.md`

## Como funciona

- As habilidades ficam no array `skills`.
- Cada item do array possui `name` e `category`.
- A secao de habilidades usa `skills.map()` para renderizar automaticamente cada card.
- Ao adicionar novos objetos no array, novos cards aparecem na tela sem alterar o JSX da secao.

## Por que foi feito assim

- Manter as habilidades em um array centraliza os dados da secao.
- Isso evita repeticao manual de HTML.
- A abordagem facilita adicionar, remover ou reorganizar tecnologias.

## Conceitos aprendidos

- Atualizacao de dados renderizados por React.
- Reaproveitamento de estrutura com `map`.
- Separacao entre dados e layout.

## Alternativas possiveis

- Escrever os novos cards manualmente no JSX.
- Criar categorias separadas para habilidades de frontend, backend, ferramentas e infraestrutura.
- Mover os dados para um arquivo separado no futuro.

## Melhorias futuras

- Agrupar habilidades por categoria.
- Adicionar icones para tecnologias principais.
- Reavaliar a ordem das habilidades conforme o foco profissional do portfolio.
