export interface FeaturedProject {
  title: string;
  org: string;
  description: string;
  bullets: string[];
  tech: string[];
  links: { label: string; url: string }[];
}

// ============================================================
// Projetos em destaque. Edite livremente: mude titulo, descricao,
// tecnologias ou links, ou duplique o bloco para adicionar mais um.
// ============================================================
export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    title: 'Movva',
    org: 'Em produção',
    description:
      'Aplicativo mobile em desenvolvimento ativo, com telas nativas para Android e iOS.',
    bullets: [
      'Desenvolvimento das telas Android nativas em Kotlin.',
      'Contribuição na versão iOS em Swift.'
    ],
    tech: ['Kotlin', 'Swift', 'Android'],
    links: [
      { label: 'Código no GitHub', url: 'https://github.com/Kk3tillen/Movva' }
    ]
  },
  {
    title: 'Suricato',
    org: 'Projeto acadêmico — UFRN',
    description:
      'Plataforma web para atendimento e tratamento de ocorrências urbanas.',
    bullets: [
      'Desenvolvimento de funcionalidades da plataforma em conjunto com a equipe.',
      'Aplicação containerizada com Docker para facilitar o ambiente de desenvolvimento.'
    ],
    tech: ['JavaScript', 'Java', 'Docker', 'HTML', 'CSS', 'Scrum'],
    links: [
      { label: 'Código no GitHub', url: 'https://github.com/Kk3tillen/Suricato' }
    ]
  },
  {
    title: 'CompreFood',
    org: 'Projeto de estudo',
    description:
      'Projeto desenvolvido para estudo de Spring Boot, com backend em Java e interface web.',
    bullets: [
      'Modelagem e implementação da API com Spring Boot.',
      'Construção da interface web para consumo da API.'
    ],
    tech: ['Java', 'Spring Boot', 'JavaScript', 'CSS', 'HTML'],
    links: [
      { label: 'Código no GitHub', url: 'https://github.com/Kk3tillen/CompreFood' }
    ]
  },
  {
    title: 'To-Do',
    org: 'Projeto de estudo',
    description:
      'Aplicação simples de lista de tarefas desenvolvida em React.',
    bullets: [
      'Gerenciamento de estado das tarefas com hooks do React.',
      'Deploy contínuo via Vercel.'
    ],
    tech: ['React', 'JavaScript', 'CSS'],
    links: [
      { label: 'Código no GitHub', url: 'https://github.com/Kk3tillen/To-Do' },
      { label: 'Ver aplicação', url: 'https://to-do-ten-nu.vercel.app' }
    ]
  },
  {
    title: 'Cat Gallery',
    org: 'Projeto de estudo',
    description:
      'Galeria de imagens de gatinhos consumindo a The Cat API, desenvolvida para a finalização do curso de introdução a Vue.js e Nuxt do PET-CC UFRN.',
    bullets: [
      'Consumo de API externa (The Cat API) para exibição das imagens.',
      'Construção da interface com Vue.js.'
    ],
    tech: ['Vue.js', 'Nuxt', 'JavaScript'],
    links: [
      { label: 'Código no GitHub', url: 'https://github.com/Kk3tillen/cat-gallery/tree/main' },
      { label: 'Ver aplicação', url: 'https://cat-gallery-ecru.vercel.app/' }
    ]
  },
  {
    title: 'Tiro ao Alvo',
    org: 'Projeto acadêmico — PPI',
    description:
      'Jogo web desenvolvido para a matéria de Projeto e Prática Interdisciplinar (PPI).',
    bullets: [
      'Lógica do jogo implementada em JavaScript, com backend em PHP.',
      'Publicação do jogo em hospedagem própria.'
    ],
    tech: ['PHP', 'JavaScript', 'CSS'],
    links: [
      { label: 'Código no GitHub', url: 'https://github.com/Kk3tillen/Tiro-ao-alvo' },
      { label: 'Jogar', url: 'https://raposo-nao-pegue.site.je/index.php' }
    ]
  },
  {
    title: 'Dogão da Praça',
    org: 'Projeto de estudo',
    description:
      'Site para realização de pedidos de cachorro-quente simples e gourmet, produzido para o aprendizado de HTML, CSS e JavaScript.',
    bullets: [
      'Construção da interface e do fluxo de pedidos do zero.',
      'Publicação via GitHub Pages.'
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'Código no GitHub', url: 'https://github.com/Kk3tillen/dogao-da-praca' },
      { label: 'Ver site', url: 'https://kk3tillen.github.io/dogao-da-praca/' }
    ]
  },
  {
    title: 'Change Color Voice',
    org: 'Projeto de estudo',
    description:
      'Pequeno projeto de teste utilizando a biblioteca Sphinx4 para reconhecimento de voz.',
    bullets: [
      'Integração com a biblioteca Sphinx4 para captura e reconhecimento de comandos de voz.'
    ],
    tech: ['Java', 'Sphinx4'],
    links: [
      { label: 'Código no GitHub', url: 'https://github.com/Kk3tillen/change-color-voice' }
    ]
  },
  {
    title: 'Som Animal',
    org: 'Projeto acadêmico — PEOO',
    description:
      'Projeto em Java desenvolvido para exemplificar o uso de polimorfismo em aulas de laboratório ' +
      'da disciplina de Programação Estruturada e Orientada a Objetos.',
    bullets: [
      'Modelagem de classes e hierarquia de herança para demonstrar polimorfismo na prática.',
      'Usado como material de apoio durante a monitoria da disciplina.'
    ],
    tech: ['Java', 'POO'],
    links: [
      { label: 'Código no GitHub', url: 'https://github.com/Kk3tillen/Som-Animal/' }
    ]
  },
  {
    title: 'Algoritmo Java — Notas de Monitoria',
    org: 'Material de apoio — IFRN',
    description:
      'Repositório em Markdown reunindo os principais assuntos de Java estudados pelos alunos ' +
      'durante a monitoria de Algoritmos e Programação Orientada a Objetos.',
    bullets: [
      'Conteúdo organizado por tópicos para revisão rápida antes de provas e listas.',
      'Usado como referência de apoio pelos alunos monitorados.'
    ],
    tech: ['Java', 'Markdown', 'Material didático'],
    links: [
      { label: 'Ver repositório', url: 'https://github.com/Kk3tillen/Algoritmo-Java.git' },
      { label: 'Ver site', url: 'https://kk3tillen.github.io/Algoritmo-Java/' }
    ]
  },
  {
    title: 'App Gamificado de Espanhol',
    org: 'IFRN',
    description:
      'Aplicativo Android gamificado para aprendizagem de tarefas comunicativas em espanhol. ' +
      '1º lugar na SECITEX 2023 (categoria Ciências Exatas e da Terra) e na EXPOTEC 2022 (Mostra de Banners).',
    bullets: [
      'Desenvolvimento do servidor com Apache Tomcat e das interfaces Android nativas em Java.',
      'Design completo do app no Figma, incluindo os protótipos de tela.',
      'Modelagem do banco de dados do conceitual à implementação física, com diagramas UML.'
    ],
    tech: ['Android Studio', 'Java', 'Apache Tomcat', 'MySQL Workbench', 'Figma'],
    links: [
      { label: 'Mais sobre o projeto', url: 'https://drive.google.com/file/d/1sjVCE4Mqf4cutymw481iEkTXOxbStOCZ/view?usp=sharing' },
      { label: 'Protótipos de tela', url: 'https://encurtador.com.br/OMgkw' }
    ]
  }
];
