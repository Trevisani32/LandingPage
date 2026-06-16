# Entrega: base visual global e header

Data: 2026-06-16

## O que foi implementado

- Definicao de variaveis CSS globais para cores.
- Criacao de reset basico para box model, body, links, listas e campos.
- Estilizacao inicial do header e da navegacao.
- Criacao da classe `page-section` para limitar largura e padronizar espacamento.

## Arquivos alterados

- `src/index.css`
- `src/App.css`

## Como funciona

- As variaveis em `:root` centralizam cores como fundo, texto, bordas e cor primaria.
- A classe `page-section` define largura maxima, centralizacao e espacamento vertical.
- O header usa Flexbox para posicionar o nome de um lado e os links do outro.
- A navegacao usa `gap` para controlar o espaco entre os links.

## Por que foi feito assim

- Variaveis CSS tornam o visual mais consistente e facil de alterar.
- Um reset simples reduz diferencas padrao entre navegadores.
- Flexbox e adequado para alinhar itens em uma linha, como logo e menu.
- A largura maxima evita que o conteudo fique espalhado demais em telas grandes.

## Conceitos aprendidos

- Variaveis CSS.
- Reset CSS basico.
- Box model com `box-sizing: border-box`.
- Flexbox para alinhamento horizontal.
- Reutilizacao de classes de layout.

## Alternativas possiveis

- Usar CSS Modules para escopar estilos por componente.
- Usar uma biblioteca de estilos, como Tailwind CSS.
- Usar uma fonte externa para melhorar a identidade visual.

## Melhorias futuras

- Adicionar estado visual de hover nos links do menu.
- Tornar o header responsivo para telas pequenas.
- Avaliar se o header deve ser fixo ou apenas permanecer no fluxo normal da pagina.
