# Entrega: adicao do projeto Bifurca na secao de projetos

Data: 2026-12-07

## O que foi implementado

- Inclusao de um novo card na secao de projetos, apresentando o Bifurca.
- O card segue exatamente o mesmo formato dos outros: titulo, descricao, lista de tecnologias e link para a demonstracao publicada.

## Arquivos alterados

- `src/App.jsx`
- `anotacoes/2026-12-07/01-adicao-projeto-bifurca.md`

## Como funciona

- A secao de projetos nao tem HTML escrito card a card. Existe um array `projects`, e o JSX percorre esse array com `projects.map(...)` gerando um `<article className="project-card">` para cada item.
- Por isso, acrescentar um projeto e acrescentar um objeto ao array. Nenhuma marcacao nova precisou ser escrita.
- Cada objeto tem `title`, `description`, `tags` e, opcionalmente, `demo`. O JSX usa um operador ternario: havendo `demo`, o card mostra "Ver demonstracao" apontando para fora; nao havendo, mostra um link para a secao de contato. O card da propria Landing Page e o unico sem `demo`, e e por isso que ele exibe o texto diferente.
- A lista `tags` tambem e percorrida com `.map(...)`, gerando um `<li>` por tecnologia.
- Cada item renderizado em lista no React precisa de uma `key` estavel. Aqui a `key` do card e o proprio `project.title`, e a da tag e o proprio texto da tag. Funciona porque os dois sao unicos dentro de suas listas.

## Por que foi feito assim

- O projeto foi inserido entre o Agendador e o Cadastrador porque a lista esta em ordem alfabetica (Agendador, Bifurca, Cadastrador, Gerenciador, Landing Page). Manter a ordem existente evita que a secao pareca desorganizada.
- A descricao abre pelo diferencial, nao pela tecnologia. Encurtar link e commodity; o que distingue o projeto e o link executar um fluxo de decisao e o clique aparecer num mapa ao vivo. Quem le o card em poucos segundos precisa entender isso primeiro.
- Nas `tags` entrou `SSE` em vez de uma quarta tecnologia generica. Angular, Spring Boot e Java ja aparecem em outros cards; `SSE` sinaliza tempo real, que e o que esse projeto tem de diferente.

## Conceitos aprendidos

- Renderizacao de listas no React com `.map()` e o papel da prop `key`.
- Renderizacao condicional com operador ternario dentro do JSX.
- Separar dados (o array `projects`) da apresentacao (o JSX que percorre o array): acrescentar conteudo deixa de exigir mexer em marcacao.

## Alternativas possiveis

- Mover o array `projects` para um arquivo proprio, por exemplo `src/dados/projetos.js`, importando no `App.jsx`. Deixa o componente menor e os dados mais faceis de achar; em compensacao, espalha a informacao por mais arquivos.
- Transformar o card em um componente separado, `ProjectCard.jsx`, recebendo o projeto por props. Vale a pena quando o card ganhar logica propria; hoje ele e simples o bastante para nao justificar.
- Buscar os projetos de uma API ou de um CMS em vez de deixa-los no codigo. Daria atualizacao sem novo deploy, ao custo de uma dependencia externa e de a pagina deixar de ser totalmente estatica.
- Acrescentar um campo `repo` e um segundo link no card, levando ao codigo no GitHub. Hoje existe apenas o link global do GitHub no final da pagina.

## Melhorias futuras

- Avaliar se o Bifurca deveria abrir a lista em vez de seguir a ordem alfabetica, por ser o projeto que mais mostra algoritmo e arquitetura.
- Considerar um campo `repo` por projeto, para quem quiser ir direto ao codigo de um projeto especifico.
- Avaliar uma imagem ou miniatura por card, hoje inexistente.
