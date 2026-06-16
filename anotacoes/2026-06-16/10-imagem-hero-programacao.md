# Entrega: imagem do hero relacionada a programacao

Data: 2026-06-16

## O que foi implementado

- Geracao de uma nova imagem para o hero com tema de programacao.
- Adicao do arquivo `hero-programming.png` na pasta `src/assets`.
- Substituicao da imagem antiga do hero pela nova imagem.
- Ajuste do tamanho e borda da imagem dentro do card visual.

## Arquivos alterados

- `src/App.jsx`
- `src/App.css`
- `src/assets/hero-programming.png`
- `anotacoes/2026-06-16/10-imagem-hero-programacao.md`

## Como funciona

- A imagem foi importada no React a partir de `src/assets/hero-programming.png`.
- O componente `App` usa essa imagem no bloco `hero-visual`.
- O Vite processa o arquivo importado e inclui a imagem corretamente no build final.
- O CSS controla a largura maxima da imagem para ela se adaptar ao espaco disponivel.

## Por que foi feito assim

- A imagem anterior era abstrata e nao comunicava claramente desenvolvimento de software.
- A nova imagem reforca visualmente o tema de programacao, backend, infraestrutura e interfaces.
- Manter o asset dentro de `src/assets` deixa a imagem versionada junto com o projeto.
- Ajustar pelo CSS evita depender do tamanho original da imagem.

## Conceitos aprendidos

- Geracao de asset visual para uso em projeto frontend.
- Importacao de imagem no React com Vite.
- Uso de asset local em componente.
- Ajuste visual de imagem com CSS.

## Alternativas possiveis

- Usar uma foto real do desenvolvedor.
- Usar uma ilustracao SVG criada manualmente.
- Usar uma imagem de banco de imagens.
- Criar uma composicao em CSS/HTML sem bitmap.

## Melhorias futuras

- Otimizar a imagem para reduzir tamanho do arquivo.
- Criar uma versao WebP para melhorar performance.
- Testar visualmente o recorte da imagem em telas menores.
- Avaliar se uma foto pessoal combinaria melhor com o objetivo profissional do portfolio.

## Prompt usado

```text
Use case: stylized-concept
Asset type: landing page hero image for a developer portfolio
Primary request: create a modern programming-themed hero illustration to replace a generic abstract image beside an introduction section.
Scene/backdrop: dark neutral studio backdrop compatible with a dark website, subtle depth, no text.
Subject: a sleek laptop with glowing code-like UI panels, floating terminal windows, small server/database blocks, and clean geometric technology elements.
Style/medium: polished 3D illustration with realistic materials, modern SaaS/product visual style.
Composition/framing: centered square composition, subject fully visible with generous padding, suitable to sit inside a rounded card on the right side of a landing page.
Lighting/mood: soft teal accent lighting, professional, calm, technical, not flashy.
Color palette: charcoal, graphite, teal, muted cyan, small violet accents.
Constraints: no readable code, no letters, no logos, no brand marks, no watermark, no people, no hands, no clutter.
```
