export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  bullets: string[];
  tech: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Desenvolvedora Mobile Júnior',
    org: 'Gertec',
    period: '11/2024 — atualmente',
    bullets: [
      'Desenvolvimento de aplicações mobile voltadas para meios de pagamento, com Java e Kotlin.',
      'Melhoria contínua e manutenção de aplicações MDM em produção, com foco em estabilidade, desempenho e confiabilidade.',
      'Organização das entregas com metodologias ágeis combinadas: Scrum e Kanban.'
    ],
    tech: ['Android Studio', 'Java', 'Kotlin', 'JavaScript', 'Express', 'Angular', 'Git']
  },
  {
    role: 'Desenvolvedora Mobile — Projeto de Pesquisa',
    org: 'IFRN',
    period: '2022 — 2023',
    bullets: [
      'Desenvolvedora Android nativa no projeto "Aplicativo Gamificado para a Aprendizagem de Tarefas Comunicativas em Espanhol".',
      'Responsável pelo servidor com Apache Tomcat, pelas interfaces no Android Studio e pelo design completo do app no Figma.',
      'Elaboração de diagramas UML e modelagem do banco de dados, do modelo conceitual à implementação física.'
    ],
    tech: ['Java', 'Android Studio', 'Apache Tomcat', 'MySQL', 'UML', 'Figma']
  },
  {
    role: 'Monitora de Programação Estruturada e OO',
    org: 'IFRN',
    period: '2022 — 2023 (5 meses)',
    bullets: [
      'Encontros presenciais e remotos para tirar dúvidas de alunos em PEOO e Algoritmos, em Java.',
      'Apoio em sala de aula aos professores das disciplinas.',
      'Produção de materiais digitais de apoio publicados no GitHub Pages.'
    ],
    tech: ['Java', 'POO', 'Didática']
  }
];
