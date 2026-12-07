# Entrega: adicao do projeto Flux na secao de projetos

Data: 2026-12-07

## O que foi implementado

- Inclusao de um novo card na secao de projetos, apresentando o Flux, o sistema de financas pessoais.
- O Flux ainda nao tem demonstracao publicada. Por isso, o card leva ao codigo no GitHub em vez de "Ver demonstracao".
- Para isso, os projetos ganharam um campo opcional `repo`, e o card passou a ter tres casos de link em vez de dois.

## Arquivos alterados

- `src/App.jsx`
- `anotacoes/2026-12-07/02-adicao-projeto-flux.md`

## Como funciona

- Como no card do Bifurca, acrescentar um projeto e acrescentar um objeto ao array `projects`: o `projects.map(...)` gera o `<article className="project-card">` sozinho.
- O link do card agora escolhe entre tres casos:
  - havendo `demo`, mostra "Ver demonstracao";
  - nao havendo `demo` mas havendo `repo`, mostra "Ver codigo no GitHub";
  - nao havendo nenhum dos dois, mostra o link para a secao de contato, como antes.
- A escolha e feita com dois operadores ternarios encadeados no JSX: `demo ? ... : repo ? ... : ...`. A ordem importa: a demonstracao vem primeiro porque, quando existir, ela e o melhor jeito de conhecer o projeto.
- O link do GitHub usa `target="_blank"` com `rel="noopener noreferrer"`, como o da demonstracao. O `noopener` impede que a pagina aberta controle esta pela `window.opener`.

## Por que foi feito assim

- O card entra entre o Cadastrador e o Gerenciador de Tarefas, mantendo a ordem alfabetica da lista.
- A descricao abre pelo diferencial, como a do Bifurca. Importar extrato e categorizar existe em muitos apps de financas. O que distingue o Flux e olhar para a frente: ele projeta o saldo dos proximos meses somando faturas, parcelas e contas recorrentes.
- Nas `tags` entrou `PostgreSQL`. Angular, Spring Boot e Java ja aparecem em outros cards, e o PostgreSQL mostra um banco relacional de producao (nos outros cards, os bancos que aparecem sao H2 e SQLite).
- Um card sem link para o projeto mandaria o visitante para o contato, o que nao faz sentido para um projeto que ja esta publico no GitHub. O campo `repo` resolve isso agora. Quando a demonstracao sair, basta acrescentar `demo`, e o card troca o link sozinho.

## Conceitos aprendidos

- Ternario encadeado no JSX para escolher entre mais de dois casos.
- Campos opcionais num array de dados: cada objeto so declara o que tem, e a apresentacao decide o que mostrar.
- O papel do `rel="noopener noreferrer"` em links que abrem outra aba.

## Alternativas possiveis

- Mostrar os dois links ao mesmo tempo quando o projeto tiver demonstracao e codigo. Ajuda quem quer ir direto ao codigo, mas deixa o card mais carregado.
- Trocar o ternario encadeado por uma funcao, por exemplo `linkDoProjeto(project)`, que devolve o link certo. Fica mais legivel se surgirem mais casos; com tres, o ternario ainda se le bem.
- Deixar o Flux fora da lista ate a demonstracao sair. Evita um card diferente dos outros, mas esconde um projeto que ja pode ser avaliado pelo codigo.

## Melhorias futuras

- Quando a demonstracao do Flux for publicada, acrescentar `demo` ao objeto dele.
- Considerar o campo `repo` nos outros projetos, que hoje so levam a demonstracao.
- Acrescentar o Bifurca e o Flux a tabela "Projetos apresentados" do `README.md`.
