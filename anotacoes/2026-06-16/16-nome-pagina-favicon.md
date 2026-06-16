# Entrega: nome da pagina e favicon

Data: 2026-06-16

## O que foi implementado

- Alteracao do titulo da aba do navegador.
- Ajuste do idioma do documento para `pt-BR`.
- Adicao de uma meta description para melhorar apresentacao e SEO basico.
- Substituicao do favicon padrao por um icone proprio relacionado a codigo.

## Arquivos alterados

- `index.html`
- `public/favicon.svg`
- `anotacoes/2026-06-16/16-nome-pagina-favicon.md`

## Como funciona

- A tag `<title>` define o texto exibido na aba do navegador.
- O atributo `lang="pt-BR"` informa o idioma principal da pagina para navegador, leitores de tela e mecanismos de busca.
- A meta description resume o conteudo da pagina.
- O arquivo `public/favicon.svg` e carregado pela tag `<link rel="icon">` e aparece como icone da aba.

## Por que foi feito assim

- O titulo `portfolio` era generico e pouco profissional.
- Usar o nome e a area de atuacao deixa a pagina mais clara para visitantes.
- O favicon com simbolos de codigo combina com o objetivo de portfolio de desenvolvedor.
- SVG foi escolhido por ser leve, escalavel e facil de editar.

## Conceitos aprendidos

- Uso da tag `<title>`.
- Meta description.
- Atributo `lang`.
- Favicon em SVG.
- Arquivos publicos no Vite.

## Alternativas possiveis

- Usar um favicon em PNG.
- Criar um logotipo mais elaborado com iniciais.
- Usar uma foto ou monograma pessoal como icone.
- Criar favicons em varios tamanhos para suporte mais amplo.

## Melhorias futuras

- Criar uma identidade visual completa com logo.
- Adicionar metatags Open Graph para compartilhamento em redes sociais.
- Criar `apple-touch-icon` para dispositivos Apple.
- Revisar titulo e descricao antes do deploy final.
