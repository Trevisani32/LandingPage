# Entrega: estrutura semantica da landing page

Data: 2026-06-16

## O que foi implementado

- Criacao da estrutura principal da pagina.
- Adicao das secoes: header, hero, sobre, habilidades, projetos, contato e footer.
- Criacao de links de navegacao interna entre as secoes.

## Arquivos alterados

- `src/App.jsx`

## Como funciona

- O `header` contem a navegacao principal.
- O `main` guarda o conteudo principal da pagina.
- Cada `section` representa uma area importante da landing page.
- Os links do menu usam ids como `#sobre`, `#habilidades`, `#projetos` e `#contato` para rolar ate as secoes correspondentes.

## Por que foi feito assim

- Tags semanticas deixam o HTML mais claro para pessoas, navegadores e ferramentas de acessibilidade.
- Separar a pagina em secoes facilita a manutencao e a futura componentizacao.
- A navegacao interna melhora a experiencia do usuario em uma landing page de pagina unica.

## Conceitos aprendidos

- HTML semantico dentro do JSX.
- Uso de `className` no React.
- Uso de ids para navegacao por ancora.
- Organizacao inicial de uma landing page.

## Alternativas possiveis

- Criar um componente separado para cada secao desde o inicio.
- Usar rotas, embora nao seja necessario para uma landing page simples.
- Criar os dados de habilidades e projetos em arrays para renderizar listas dinamicamente.

## Melhorias futuras

- Separar `Header`, `Hero`, `About`, `Skills`, `Projects`, `Contact` e `Footer` em componentes.
- Substituir os textos temporarios por conteudo real.
- Adicionar links reais para projetos e redes profissionais.
