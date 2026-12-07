import './App.css'
import heroImage from './assets/hero-programming.png'

const skills = [
  { name: 'JavaScript', category: 'Linguagem', description: 'Linguagem usada para criar interações, regras no frontend e comportamentos dinâmicos em páginas web.' },
  { name: 'React', category: 'Frontend', description: 'Biblioteca para construir interfaces com componentes reutilizáveis e estado controlado.' },
  { name: 'TypeScript', category: 'Linguagem', description: 'Extensão do JavaScript que adiciona tipagem para reduzir erros e melhorar manutenção.' },
  { name: 'Angular', category: 'Frontend', description: 'Framework completo para criar aplicações web estruturadas, escaláveis e padronizadas.' },
  { name: 'Node.js', category: 'Backend', description: 'Ambiente para executar JavaScript no servidor e criar APIs, serviços e ferramentas.' },
  { name: 'Python', category: 'Backend', description: 'Linguagem versátil usada em automações, APIs, scripts, dados e desenvolvimento backend.' },
  { name: 'Java', category: 'Backend', description: 'Linguagem robusta muito usada em sistemas corporativos, APIs e aplicações backend.' },
  { name: 'Git e GitHub', category: 'Ferramentas', description: 'Ferramentas para versionar código, colaborar em projetos e publicar repositórios.' },
  { name: 'Docker', category: 'DevOps', description: 'Tecnologia para empacotar aplicações em containers e padronizar ambientes de execução.' },
  { name: 'Linux', category: 'Sistema operacional', description: 'Sistema muito usado em servidores, desenvolvimento, terminal e administração de ambientes.' },
  { name: 'SQL', category: 'Banco de dados', description: 'Linguagem para consultar, organizar e manipular dados em bancos relacionais.' },
  { name: 'Cloud', category: 'Infraestrutura', description: 'Conceitos e serviços para publicar, escalar e manter aplicações em ambientes de nuvem.' },
  { name: 'Testes Gerais', category: 'Qualidade', description: 'Práticas para validar funcionalidades, reduzir regressões e aumentar confiança no código.' },
  { name: 'IA', category: 'Tecnologia', description: 'Uso de inteligência artificial como apoio para produtividade, automação e criação de soluções.' },
]

const skillRows = [
  skills.filter((_, index) => index % 2 === 0),
  skills.filter((_, index) => index % 2 !== 0),
]

const projects = [
  {
    title: 'Agendador para Salões e Barbearias',
    description: 'Sistema full stack para organizar clientes, serviços, agenda, calendário e relatórios financeiros de um negócio de beleza.',
    tags: ['Angular', 'Spring Boot', 'Java', 'H2'],
    demo: 'https://trevisani32.github.io/agendador/',
  },
  {
    title: 'Bifurca — Encurtador com Roteamento',
    description:
      'Encurtador em que o link não aponta para um lugar: ele executa um fluxo de decisão montado arrastando blocos num canvas. O visitante é roteado por país, idioma, dispositivo, horário ou teste A/B, e cada clique aparece num mapa em tempo real já com o ramo que o atendeu.',
    tags: ['Angular', 'Spring Boot', 'Java', 'SSE'],
    demo: 'https://trevisani32.github.io/bifurca/',
  },
  {
    title: 'Cadastrador de Clientes',
    description: 'Sistema full stack de cadastro de clientes com endereços, contatos e vínculos de parentesco, autenticação JWT, busca automática de CEP e testes automatizados (unitários, integração e E2E).',
    tags: ['Angular', 'Spring Boot', 'Java', 'JWT'],
    demo: 'https://trevisani32.github.io/cadastrador/',
  },
  {
    title: 'Flux — Finanças Pessoais',
    description:
      'Finanças pessoais que olham para a frente: além de importar extratos OFX e CSV sem duplicar lançamentos e categorizar por regras, o Flux projeta o saldo dos próximos meses somando faturas de cartão, parcelas e contas recorrentes, e compara o gasto de cada categoria com o orçamento do mês.',
    tags: ['Angular', 'Spring Boot', 'Java', 'PostgreSQL'],
    repo: 'https://github.com/Trevisani32/flux',
  },
  {
    title: 'Gerenciador de Tarefas',
    description:
      'Quadro kanban de time, estilo Trello: cartões com etiquetas, checklists e prazos, drag-and-drop que funciona no toque, calendário, tabela e dashboard. Multiusuário com papéis de dono, editor e leitor, autenticação JWT e testes nas três camadas.',
    tags: ['React', 'Node.js', 'TypeScript', 'SQLite'],
    demo: 'https://trevisani32.github.io/gerenciador-tarefas/',
  },
  {
    title: 'Landing Page de Portfólio',
    description: 'Página pessoal criada para apresentar perfil profissional, habilidades e projetos como desenvolvedor full stack.',
    tags: ['React', 'CSS', 'Vite'],
  },
]

const github = 'https://github.com/trevisani32'

const certificates = [
  {
    title: 'Desenvolvimento Frontend',
    issuer: 'CursoemVideo',
    year: '2025',
    description: 'Estudos focados em HTML5, CSS3 e JavaScript, com prática na construção de interfaces responsivas.',
  },
  {
    title: 'Backend e APIs',
    issuer: 'Anhanguera',
    year: 'Cursando',
    description: 'Conteúdos do curso de Análise e Desenvolvimento de Sistemas: criação de APIs, organização de regras de negócio, persistência e integração com o frontend.',
  },
  {
    title: 'Banco de Dados e SQL',
    issuer: 'Anhanguera',
    year: 'Cursando',
    description: 'Fundamentos de modelagem, consultas SQL e manipulação de dados em aplicações web, dentro do curso de Análise e Desenvolvimento de Sistemas.',
  },
]

const stats = [
  { value: 'Full Stack', label: 'Perfil profissional' },
  { value: '9+', label: 'Tecnologias estudadas' },
  { value: '100%', label: 'Foco em evolução' },
]

function App() {

  return (
    <>
      <div className="animated-background" aria-hidden="true" />

      <header className="header">
        <nav className="nav">

          <strong className="logo"> Ygor Paes Trevisani</strong>

          <ul className="nav-links">
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#habilidades">Habilidades</a></li>
            <li><a href="#certificados">Certificados</a></li>
            <li><a href="#projetos">Projetos</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>

        </nav>
      </header>

      <main>
        <section className="page-section hero" id="home">
          <div className="hero-content">
            <p className="hero-eyebrow">Olá, eu sou Ygor!</p>

            <h1 className="hero-title">Desenvolvedor Full Stack focado em criar soluções web modernas</h1>

            <p className="hero-description">Tenho experiência em desenvolvimento full stack, com foco em construir interfaces claras, aplicações bem organizadas e soluções eficientes para problemas reais.</p>

            <div className="hero-buttons">
              <a className="btn btn-primary" href="#projetos">Ver projetos</a>
              <a className="btn btn-secondary" href="#contato">Entrar em contato</a>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <img src={heroImage} alt="" />
          </div>
        </section>

        <section className="page-section" id="sobre">
          <div className="section-header">
            <span className="section-eyebrow">Sobre</span>
            <h2>Sobre mim</h2>
            <p>Um pouco sobre minha trajetória, meus interesses e minha forma de trabalhar.</p>
          </div>

          <div className="about-grid">
            <p>Sou um desenvolvedor apaixonado por tecnologia e inovação. Gosto de entender problemas, organizar ideias e transformar requisitos em soluções funcionais, claras e bem estruturadas.</p>

            <p>Meu objetivo é evoluir como profissional full stack, combinando boa base de frontend, backend, banco de dados e boas práticas para atuar em projetos reais com responsabilidade técnica.</p>
          </div>

          <ul className="stats-grid">
            {stats.map((stat) => (
              <li className="stat-card" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="page-section" id="habilidades">
          <div className="section-header">
            <span className="section-eyebrow">Stack</span>
            <h2>Habilidades</h2>
            <p>Tecnologias que uso para construir aplicações modernas, responsivas e bem organizadas.</p>
          </div>
          
          <div className="skills-carousel" aria-label="Lista de habilidades em carrossel">
            {skillRows.map((row, rowIndex) => (
              <div
                className={`skills-row ${rowIndex === 1 ? 'skills-row-reverse' : ''}`}
                key={rowIndex}
              >
                <div className="skills-track">
                  {[...row, ...row].map((skill, index) => (
                    <article
                      className="skill-card"
                      key={`${skill.name}-${index}`}
                      aria-hidden={index >= row.length}
                      tabIndex={index < row.length ? 0 : -1}
                    >
                      <strong>{skill.name}</strong>
                      <span>{skill.category}</span>
                      <p className="skill-tooltip">{skill.description}</p>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="page-section" id="certificados">
          <div className="section-header">
            <span className="section-eyebrow">Formação</span>
            <h2>Certificados</h2>
            <p>Registros de estudos e formações que reforçam minha evolução técnica como desenvolvedor.</p>
          </div>

          <div className="certificates-grid">
            {certificates.map((certificate) => (
              <article className="certificate-card" key={certificate.title}>
                <div className="certificate-meta">
                  <span>{certificate.issuer}</span>
                  <span>{certificate.year}</span>
                </div>

                <h3>{certificate.title}</h3>
                <p>{certificate.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="page-section" id="projetos">
          <div className="section-header">
            <span className="section-eyebrow">Portfólio</span>
            <h2>Projetos</h2>
            <p>Alguns trabalhos que mostram minha evolução e minha capacidade de resolver problemas reais.</p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>

                <ul className="project-tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>

                {project.demo ? (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">Ver demonstração</a>
                ) : project.repo ? (
                  <a href={project.repo} target="_blank" rel="noopener noreferrer">Ver código no GitHub</a>
                ) : (
                  <a href="#contato">Conversar sobre este tipo de projeto</a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="page-section" id="contato">
          <div className="section-header">
            <span className="section-eyebrow">Contato</span>
            <h2>Vamos conversar?</h2>
            <p>Estou disponível para oportunidades, colaborações e novos projetos.</p>
          </div>

          <div className="contact-card">
            <p>Se você quer conversar sobre uma oportunidade, projeto ou colaboração, envie uma mensagem por e-mail ou veja meu código no GitHub.</p>

            <div className="contact-actions">
              <a className="btn btn-primary" href="mailto:Trevisygor@hotmail.com">Trevisygor@hotmail.com</a>
              <a className="btn btn-secondary" href={github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; 2026 Ygor Paes Trevisani. Todos os direitos reservados.</p>
      </footer>
    </>
  )
}

export default App
