# Entrega: secao de certificados

Data: 2026-06-16

## O que foi implementado

- Criacao da secao `Certificados`.
- Adicao do link `Certificados` no menu de navegacao.
- Criacao do array `certificates` com dados dos certificados.
- Renderizacao dos certificados com `map`.
- Estilizacao dos certificados em formato de cards responsivos.

## Arquivos alterados

- `src/App.jsx`
- `src/App.css`
- `anotacoes/2026-06-16/11-secao-certificados.md`

## Como funciona

- O array `certificates` armazena titulo, emissor, ano e descricao de cada certificado.
- A secao usa `certificates.map()` para criar um card para cada certificado.
- O `id="certificados"` permite que o link do menu leve diretamente para a secao.
- A classe `certificates-grid` organiza os cards em colunas.
- Em telas menores, a media query muda a grade para uma unica coluna.

## Por que foi feito assim

- Certificados ajudam a reforcar aprendizado, evolucao e credibilidade profissional.
- Colocar a secao entre habilidades e projetos cria uma sequencia logica: stack, formacao e aplicacao pratica.
- Usar dados em array mantem o padrao ja aplicado em habilidades e projetos.
- Cards deixam cada certificado separado e facil de escanear.

## Conceitos aprendidos

- Criacao de nova secao em uma landing page.
- Navegacao interna por ancora.
- Renderizacao de lista de objetos com `map`.
- Reutilizacao de padroes visuais com CSS Grid.
- Organizacao de conteudo profissional.

## Alternativas possiveis

- Exibir certificados como uma linha do tempo.
- Adicionar link para visualizar cada certificado.
- Agrupar certificados por categoria.
- Criar um componente `CertificateCard`.

## Melhorias futuras

- Substituir os textos temporarios pelos certificados reais.
- Adicionar links para certificados publicados.
- Incluir instituicao, carga horaria e data de emissao real.
- Adicionar filtro por area de conhecimento se a lista crescer.
