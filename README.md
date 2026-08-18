# Landing Page de Portfólio

Página pessoal de apresentação profissional: perfil, habilidades, formação e os projetos de portfólio, com links para as demonstrações online de cada sistema.

- **Frontend:** React 19 + Vite 8 (JavaScript, sem framework de UI)
- **Estilo:** CSS próprio, layout responsivo e fundo animado
- **Deploy:** GitHub Pages, publicado automaticamente a cada push na `main`

## 🔗 Online

**https://trevisani32.github.io/LandingPage/**

## Projetos apresentados

| Projeto | Stack | Demo |
|---|---|---|
| Agendador para salões e barbearias | Angular · Spring Boot · Java · H2 | https://trevisani32.github.io/agendador/ |
| Cadastrador de clientes | Angular · Spring Boot · Java · JWT | https://trevisani32.github.io/cadastrador/ |
| Gerenciador de tarefas (kanban) | React · Node.js · TypeScript · SQLite | https://trevisani32.github.io/gerenciador-tarefas/ |

## Rodando localmente

Requer Node.js 20+.

```bash
npm install
npm run dev
```

A aplicação sobe em `http://localhost:5173/LandingPage/`.

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento com hot reload |
| `npm run build` | Gera a build de produção em `dist/` |
| `npm run preview` | Serve localmente a build gerada |
| `npm run lint` | Roda o ESLint no projeto |

## Estrutura

```
src/
  App.jsx      # conteúdo e seções da página (perfil, skills, formação, projetos)
  App.css      # estilos das seções
  index.css    # estilos globais e variáveis de tema
  assets/      # imagens
```

O conteúdo das seções (habilidades, formação e projetos) fica em arrays no topo de `src/App.jsx` — para atualizar a página basta editar esses dados.

## Deploy

O workflow `.github/workflows/deploy.yml` roda `npm run build` e publica `dist/` no GitHub Pages a cada push na `main`. O `base` do Vite é `/LandingPage/`, casando com o nome do repositório.

---

Feito por **Ygor Paes Trevisani** — [GitHub](https://github.com/Trevisani32) · [LinkedIn](https://www.linkedin.com/in/ygor-trevisani/)
