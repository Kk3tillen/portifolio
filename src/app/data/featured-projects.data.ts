export type ProjectCategory = 'web' | 'mobile';

export interface FeaturedProject {
  /** Usado como âncora (#proj-<id>) e para referenciar o projeto nas competências. */
  id: string;
  title: string;
  org: string;
  category: ProjectCategory;
  /** Projetos em destaque aparecem primeiro e com cartão maior. */
  highlight?: boolean;
  description: string;
  bullets: string[];
  tech: string[];
  links: { label: string; url: string }[];
}

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  web: 'Web Fullstack',
  mobile: 'Mobile'
};

const GH = 'https://github.com/Kk3tillen';

export const FEATURED_PROJECTS: FeaturedProject[] = [
  // ───────────── Web Fullstack ─────────────
  {
    id: 'suricato',
    title: 'Suricato',
    org: 'Projeto acadêmico em equipe — UFRN',
    category: 'web',
    highlight: true,
    description:
      'Plataforma web de mapa colaborativo para registro e acompanhamento de ocorrências urbanas, ' +
      'com painel de indicadores para gestores municipais.',
    bullets: [
      'API REST em Spring Boot com autenticação JWT e configuração de CORS.',
      'Dashboard de ocorrências com consultas estatísticas no PostgreSQL e migrations com Flyway.',
      'Front-end em React + Tailwind consumindo a API; ambiente com Docker Compose.',
      'Desenvolvimento em sprints Scrum, com Pull Requests e revisão de código.'
    ],
    tech: ['React', 'Spring Boot', 'PostgreSQL', 'JWT', 'Flyway', 'Docker', 'Scrum'],
    links: [{ label: 'Código no GitHub', url: `${GH}/Suricato` }]
  },
  {
    id: 'finbot',
    title: 'FinBot',
    org: 'Projeto pessoal',
    category: 'web',
    highlight: true,
    description:
      'Bot de organização financeira para WhatsApp com uma API REST em Node.js para consultar transações, resumos e metas.',
    bullets: [
      'API REST com Express (transações, resumo do mês, evolução e metas) protegida por API key.',
      'Persistência com Sequelize (ORM) sobre SQLite.',
      'Interpretação de mensagens como "Gastei 50 no mercado" para registrar gastos e receitas.'
    ],
    tech: ['Node.js', 'Express', 'REST', 'Sequelize', 'SQLite'],
    links: [{ label: 'Código no GitHub', url: `${GH}/finbot` }]
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Fullstack',
    org: 'Em desenvolvimento',
    category: 'web',
    description:
      'Loja virtual separada em back-end Spring Boot e front-end Next.js, organizada como monorepo cliente/servidor.',
    bullets: [
      'Back-end em Java com Spring Boot 4 (Gradle) e banco H2.',
      'Front-end em Next.js 16 + React 19 + Tailwind CSS 4, com TypeScript e ESLint.'
    ],
    tech: ['Spring Boot', 'Java', 'Next.js', 'React', 'TypeScript', 'Tailwind'],
    links: [{ label: 'Código no GitHub', url: `${GH}/e-commerce` }]
  },
  {
    id: 'portfolio',
    title: 'Este portfólio',
    org: 'Projeto pessoal',
    category: 'web',
    description: 'SPA em Angular 18 com componentes standalone e conteúdo orientado a dados.',
    bullets: [
      'Componentes standalone, novo control flow (@for/@if) e dados tipados em TypeScript.',
      'Imagem Docker (build Node + Nginx) e pipeline de CI no GitHub Actions; deploy na Vercel.'
    ],
    tech: ['Angular', 'TypeScript', 'Docker', 'GitHub Actions', 'Vercel'],
    links: [
      { label: 'Código no GitHub', url: `${GH}/portifolio` },
      { label: 'Ver site', url: 'https://portifolio-rho-gray.vercel.app' }
    ]
  },
  {
    id: 'compre-food',
    title: 'CompreFood',
    org: 'Projeto de estudo',
    category: 'web',
    description: 'API em Spring Boot com interface web para consumo, desenvolvida para estudo do framework.',
    bullets: [
      'Modelagem e implementação da API REST com Spring Boot.',
      'Construção da interface web que consome a API.'
    ],
    tech: ['Java', 'Spring Boot', 'REST', 'JavaScript', 'HTML', 'CSS'],
    links: [{ label: 'Código no GitHub', url: `${GH}/CompreFood` }]
  },
  {
    id: 'movva-demo',
    title: 'Movva — protótipo web',
    org: 'Projeto acadêmico — UFRN',
    category: 'web',
    description: 'Protótipo navegável do app Movva construído a partir do design no Figma.',
    bullets: [
      'Implementação em React + Vite com animações em Framer Motion.',
      'Layout pensado para celular, com moldura de dispositivo no desktop.'
    ],
    tech: ['React', 'Vite', 'Framer Motion', 'Figma'],
    links: [
      { label: 'Código no GitHub', url: `${GH}/Movva-Demo` },
      { label: 'Ver protótipo', url: 'https://movva-demo.vercel.app/' }
    ]
  },
  {
    id: 'cat-gallery',
    title: 'Cat Gallery',
    org: 'Curso PET-CC UFRN',
    category: 'web',
    description: 'Galeria de imagens consumindo a The Cat API, projeto final do curso de Vue.js e Nuxt do PET-CC UFRN.',
    bullets: ['Consumo de API REST externa.', 'Interface com Vue.js e Nuxt.'],
    tech: ['Vue.js', 'Nuxt', 'REST'],
    links: [
      { label: 'Código no GitHub', url: `${GH}/cat-gallery` },
      { label: 'Ver aplicação', url: 'https://cat-gallery-ecru.vercel.app/' }
    ]
  },
  {
    id: 'todo',
    title: 'To-Do',
    org: 'Projeto de estudo',
    category: 'web',
    description: 'Lista de tarefas em React.',
    bullets: ['Gerenciamento de estado com hooks do React.', 'Deploy contínuo via Vercel.'],
    tech: ['React', 'JavaScript', 'CSS'],
    links: [
      { label: 'Código no GitHub', url: `${GH}/To-Do` },
      { label: 'Ver aplicação', url: 'https://to-do-ten-nu.vercel.app' }
    ]
  },
  {
    id: 'tiro-ao-alvo',
    title: 'Tiro ao Alvo',
    org: 'Projeto acadêmico — PPI (IFRN)',
    category: 'web',
    description: 'Jogo web desenvolvido para a disciplina de Programação para Internet.',
    bullets: ['Lógica do jogo em JavaScript com back-end em PHP.', 'Publicação em hospedagem própria.'],
    tech: ['PHP', 'JavaScript', 'CSS'],
    links: [
      { label: 'Código no GitHub', url: `${GH}/Tiro-ao-alvo` },
      { label: 'Jogar', url: 'https://raposo-nao-pegue.site.je/index.php' }
    ]
  },
  {
    id: 'dogao',
    title: 'Dogão da Praça',
    org: 'Projeto de estudo',
    category: 'web',
    description: 'Site de pedidos de cachorro-quente feito para aprender HTML, CSS e JavaScript.',
    bullets: ['Interface e fluxo de pedidos construídos do zero.', 'Publicação via GitHub Pages.'],
    tech: ['HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'Código no GitHub', url: `${GH}/dogao-da-praca` },
      { label: 'Ver site', url: 'https://kk3tillen.github.io/dogao-da-praca/' }
    ]
  },

  // ───────────── Mobile ─────────────
  {
    id: 'movva',
    title: 'Movva',
    org: 'Projeto acadêmico em equipe — UFRN',
    category: 'mobile',
    highlight: true,
    description:
      'App de registro de treinos e dietas com gamificação (contador de dias seguidos), ' +
      'feito com Kotlin Multiplatform para Android e iOS.',
    bullets: [
      'Telas Android nativas em Kotlin e contribuição na versão iOS em Swift.',
      'Backend no Supabase (Postgres/PostgREST) acessado via Ktor; cache offline com SQLDelight.',
      'Injeção de dependências com Koin e estado com StateFlow.',
      'Testes de ViewModel, repositório e UI executados no GitHub Actions a cada PR.'
    ],
    tech: ['Kotlin Multiplatform', 'Compose', 'Supabase', 'SQLDelight', 'Koin', 'GitHub Actions'],
    links: [{ label: 'Código no GitHub', url: `${GH}/Movva` }]
  },
  {
    id: 'sabetodo',
    title: 'App Gamificado de Espanhol (¡SabeTodo!)',
    org: 'Projeto de pesquisa — IFRN',
    category: 'mobile',
    description:
      'Aplicativo Android gamificado para aprendizagem de espanhol. ' +
      '1º lugar na SECITEX 2023 e na EXPOTEC 2022.',
    bullets: [
      'Servidor com Apache Tomcat e interfaces Android nativas em Java.',
      'Design completo do app no Figma.',
      'Modelagem do banco de dados do conceitual ao físico, com diagramas UML.'
    ],
    tech: ['Java', 'Android', 'Apache Tomcat', 'MySQL', 'Figma'],
    links: [
      { label: 'Código no GitHub', url: `${GH}/SabeTodo` },
      { label: 'Servidor', url: `${GH}/Servidor-SabeTodo` },
      { label: 'Mais sobre o projeto', url: 'https://drive.google.com/file/d/1sjVCE4Mqf4cutymw481iEkTXOxbStOCZ/view?usp=sharing' }
    ]
  }
];
