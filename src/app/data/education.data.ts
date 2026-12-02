export interface EducationItem {
  course: string;
  institution: string;
  period: string;
  status: string;
  notes?: string[];
}

export interface Achievement {
  title: string;
  context: string;
  year?: string;
}

export const EDUCATION: EducationItem[] = [
  {
    course: 'Bacharelado em Tecnologia da Informação',
    institution: 'UFRN — Instituto Metrópole Digital (IMD)',
    period: 'em andamento',
    status: 'Graduação',
    notes: [
      'Disciplinas com projetos práticos: Processos de Software (Suricato), Desenvolvimento para Dispositivos Móveis (Movva), Estruturas de Dados Básicas II, Linguagem de Programação II.',
      'Prática com integração contínua (GitHub Actions), Docker e fluxo de Pull Requests.'
    ]
  },
  {
    course: 'Técnico Integrado em Informática',
    institution: 'IFRN',
    period: 'concluído',
    status: 'Ensino técnico',
    notes: ['Monitoria de PEOO e Algoritmos; projeto de pesquisa com aplicativo Android gamificado.']
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: '1º lugar — SECITEX',
    context: 'Categoria Ciências Exatas e da Terra, com o App Gamificado de Espanhol.',
    year: '2023'
  },
  {
    title: '1º lugar — EXPOTEC',
    context: 'Mostra de Banners, com o App Gamificado de Espanhol.',
    year: '2022'
  },
  {
    title: 'Curso de Vue.js e Nuxt — PET-CC UFRN',
    context: 'Projeto final: Cat Gallery, consumindo a The Cat API.'
  }
];
