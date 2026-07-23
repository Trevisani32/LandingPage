import './App.css'
import heroImage from './assets/hero-programming.png'

const skills = [
  { name: 'JavaScript', category: 'Linguagem', description: 'Linguagem usada para criar interacoes, regras no frontend e comportamentos dinamicos em paginas web.' },
  { name: 'React', category: 'Frontend', description: 'Biblioteca para construir interfaces com componentes reutilizaveis e estado controlado.' },
  { name: 'TypeScript', category: 'Linguagem', description: 'Extensao do JavaScript que adiciona tipagem para reduzir erros e melhorar manutencao.' },
  { name: 'Angular', category: 'Frontend', description: 'Framework completo para criar aplicacoes web estruturadas, escalaveis e padronizadas.' },
  { name: 'Node.js', category: 'Backend', description: 'Ambiente para executar JavaScript no servidor e criar APIs, servicos e ferramentas.' },
  { name: 'Python', category: 'Backend', description: 'Linguagem versatil usada em automacoes, APIs, scripts, dados e desenvolvimento backend.' },
  { name: 'Java', category: 'Backend', description: 'Linguagem robusta muito usada em sistemas corporativos, APIs e aplicacoes backend.' },
  { name: 'Git e GitHub', category: 'Ferramentas', description: 'Ferramentas para versionar codigo, colaborar em projetos e publicar repositorios.' },
  { name: 'Docker', category: 'DevOps', description: 'Tecnologia para empacotar aplicacoes em containers e padronizar ambientes de execucao.' },
  { name: 'Linux', category: 'Sistema operacional', description: 'Sistema muito usado em servidores, desenvolvimento, terminal e administracao de ambientes.' },
  { name: 'SQL', category: 'Banco de dados', description: 'Linguagem para consultar, organizar e manipular dados em bancos relacionais.' },
  { name: 'Cloud', category: 'Infraestrutura', description: 'Conceitos e servicos para publicar, escalar e manter aplicacoes em ambientes de nuvem.' },
  { name: 'Testes Gerais', category: 'Qualidade', description: 'Praticas para validar funcionalidades, reduzir regressões e aumentar confianca no codigo.' },
  { name: 'IA', category: 'Tecnologia', description: 'Uso de inteligencia artificial como apoio para produtividade, automacao e criacao de solucoes.' },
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
    icon: 'agendador',
  },
  {
    title: 'Cadastrador de Clientes',
    description: 'Sistema full stack de cadastro de clientes com endereços, contatos e vínculos de parentesco, autenticação JWT, busca automática de CEP e testes automatizados (unitários, integração e E2E).',
    tags: ['Angular', 'Spring Boot', 'Java', 'JWT'],
    demo: 'https://trevisani32.github.io/cadastrador/',
  },
  {
    title: 'Landing Page de Portfólio',
    description: 'Página pessoal criada para apresentar perfil profissional, habilidades e projetos como desenvolvedor full stack.',
    tags: ['React', 'CSS', 'Vite'],
  },
  {
    title: 'Sistema Web Full Stack',
    description: 'Projeto para praticar organização de telas, consumo de dados, regras de negócio e integração entre frontend e backend.',
    tags: ['Angular', 'Java', 'SQL'],
  },
  {
    title: 'API de Estudos',
    description: 'API criada para treinar estrutura de rotas, validações, persistência de dados e boas práticas de desenvolvimento backend.',
    tags: ['Node.js', 'REST', 'Git'],
  },
]

const certificates = [
  {
    title: 'Desenvolvimento Frontend',
    issuer: 'Curso ou plataforma',
    year: '2026',
    description: 'Estudos focados em HTML, CSS, JavaScript, React e construcao de interfaces responsivas.',
  },
  {
    title: 'Backend e APIs',
    issuer: 'Curso ou plataforma',
    year: '2026',
    description: 'Pratica com criacao de APIs, organizacao de regras de negocio, persistencia e integracao com frontend.',
  },
  {
    title: 'Banco de Dados e SQL',
    issuer: 'Curso ou plataforma',
    year: '2026',
    description: 'Fundamentos de modelagem, consultas SQL e manipulacao de dados em aplicacoes web.',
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
                  {project.icon === 'agendador' && (
                    <span className="project-icon" aria-label="Ícone do Agendador">
                      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M5 18h8l6-8-3-3-7 8H5v3Z" />
                        <path d="m13 18 3 3m0-14 3-3" />
                      </svg>
                    </span>
                  )}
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
            <p>Se você quer conversar sobre uma oportunidade, projeto ou colaboração, envie uma mensagem por e-mail.</p>
            <a className="btn btn-primary" href="mailto:Trevisygor@hotmail.com">Trevisygor@hotmail.com</a>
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
