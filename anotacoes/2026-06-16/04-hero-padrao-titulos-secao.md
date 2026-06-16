# Entrega: hero e padrao de titulos de secao

Data: 2026-06-16

## O que foi implementado

- Estilizacao da secao hero.
- Criacao de hierarquia visual com texto pequeno, titulo principal, descricao e botoes.
- Criacao de um padrao para os cabecalhos das secoes internas.
- Adicao das classes `section-header` e `section-eyebrow`.

## Arquivos alterados

- `src/App.jsx`
- `src/App.css`

## Como funciona

- A classe `hero` centraliza o conteudo verticalmente usando Flexbox.
- A classe `hero-eyebrow` destaca o texto introdutorio acima do titulo.
- A classe `hero-title` controla o tamanho e o peso do titulo principal.
- A classe `hero-description` usa cor mais suave para apoiar o titulo sem competir com ele.
- As classes `btn-primary` e `btn-secondary` diferenciam as acoes principais do hero.
- A classe `section-header` cria um bloco padrao com etiqueta, titulo e descricao para cada secao.

## Por que foi feito assim

- O hero precisa comunicar rapidamente quem e o profissional, o que ele faz e qual acao o visitante pode tomar.
- Botoes com estilos diferentes ajudam a indicar prioridade entre as acoes.
- O padrao de cabecalho das secoes cria ritmo visual e deixa a pagina mais facil de escanear.
- Manter classes simples neste momento ajuda no aprendizado antes de dividir tudo em componentes.

## Conceitos aprendidos

- Hierarquia visual.
- Organizacao de chamadas para acao.
- Reutilizacao de padroes visuais.
- Estilizacao de secoes em uma landing page.
- Diferenca entre conteudo principal, texto de apoio e acoes.

## Alternativas possiveis

- Criar um componente `SectionHeader` para reutilizar o padrao via props.
- Usar grid no hero para adicionar imagem ou elemento visual ao lado do texto.
- Criar uma classe base `button` e modificadores como `button-primary` e `button-secondary`.

## Melhorias futuras

- Melhorar a responsividade do hero em telas pequenas.
- Adicionar uma imagem, avatar ou elemento visual profissional.
- Transformar o padrao de cabecalho das secoes em componente reutilizavel.
- Ajustar textos para uma comunicacao mais objetiva e profissional.
