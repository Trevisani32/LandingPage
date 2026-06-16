# Entrega: ajuste do nome do projeto para LandingPage

Data: 2026-06-16

## O que foi implementado

- Ajuste do nome do pacote no `package.json`.
- Ajuste do `base` do Vite para publicacao no repositorio `LandingPage`.

## Arquivos alterados

- `package.json`
- `vite.config.js`
- `anotacoes/2026-06-16/18-ajuste-nome-projeto-landingpage.md`

## Como funciona

- O campo `name` do `package.json` identifica o projeto no contexto do Node/npm.
- O `base: '/LandingPage/'` informa ao Vite que os assets do site serao carregados a partir do caminho `/LandingPage/`.
- Isso combina com a URL esperada do GitHub Pages: `https://Trevisani32.github.io/LandingPage/`.

## Por que foi feito assim

- O usuario definiu que o nome correto do projeto deve ser `LandingPage`.
- O `base` do Vite precisa acompanhar o nome do repositorio para evitar erro de carregamento de CSS, JS e imagens no GitHub Pages.
- O nome no `package.json` deve ficar coerente com o nome do projeto.

## Conceitos aprendidos

- Relacao entre nome do repositorio e `base` do Vite.
- Ajuste de configuracao para deploy no GitHub Pages.
- Diferenca entre nome do projeto local e titulo da pagina no navegador.

## Alternativas possiveis

- Criar um repositorio chamado `portfolio` e manter `base: '/portfolio/'`.
- Criar um repositorio especial `Trevisani32.github.io` e usar `base: '/'`.
- Publicar em Vercel ou Netlify sem precisar configurar base por nome de repositorio.

## Melhorias futuras

- Confirmar se o repositorio sera exatamente `LandingPage`, respeitando maiusculas e minusculas.
- Atualizar README com link final do deploy depois da publicacao.
