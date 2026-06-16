# Entrega: configuracao para GitHub Pages

Data: 2026-06-16

## O que foi implementado

- Configuracao do `base` do Vite para publicacao em GitHub Pages.
- Criacao do workflow `Deploy GitHub Pages`.
- Preparacao do projeto para gerar build e publicar a pasta `dist`.

## Arquivos alterados

- `vite.config.js`
- `.github/workflows/deploy.yml`
- `anotacoes/2026-06-16/17-configuracao-github-pages.md`

## Como funciona

- O `base: '/portfolio/'` informa ao Vite que o site sera servido dentro do caminho `/portfolio/`.
- O workflow roda quando houver push na branch `main`.
- O GitHub Actions instala dependencias com `npm ci`.
- Depois executa `npm run build`.
- A pasta `dist` e enviada como artefato do GitHub Pages.
- A etapa final publica esse artefato como site.

## Por que foi feito assim

- Projetos Vite publicados em repositorios normais do GitHub Pages precisam configurar o caminho base.
- GitHub Actions evita subir manualmente a pasta `dist`.
- O deploy fica automatico a cada push na branch principal.
- Esse fluxo e adequado para uma landing page estatica.

## Conceitos aprendidos

- Configuracao `base` no Vite.
- GitHub Pages com GitHub Actions.
- Pipeline de build e deploy.
- Publicacao automatizada de site estatico.

## Alternativas possiveis

- Publicar manualmente a pasta `dist`.
- Usar Vercel ou Netlify.
- Usar uma branch `gh-pages`.
- Criar um repositorio especial `Trevisani32.github.io` para publicar direto na raiz do usuario.

## Melhorias futuras

- Confirmar o nome final do repositorio antes do push.
- Adicionar metatags Open Graph para melhorar compartilhamento.
- Configurar dominio personalizado se houver interesse.
