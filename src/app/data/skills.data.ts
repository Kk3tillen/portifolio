/**
 * Competências organizadas segundo os requisitos do Edital 001/2026 (ACER/AEI/PRICE — IMD/UFRN),
 * Perfil 05: Desenvolvedor(a) de Software Jr Web.
 * Cada grupo aponta para projetos (ids de featured-projects.data.ts) que comprovam a experiência.
 */
export interface SkillGroup {
  title: string;
  /** Texto do edital ao qual o grupo responde. */
  requirement: string;
  desirable?: boolean;
  items: string[];
  evidence: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Front-end',
    requirement: 'Desenvolvimento fullstack com Angular ou React',
    items: ['Angular', 'React', 'Next.js', 'Vue.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind'],
    evidence: ['portfolio', 'suricato', 'ecommerce', 'movva-demo']
  },
  {
    title: 'Back-end',
    requirement: 'NodeJS ou Java com Spring Boot',
    items: ['Java', 'Spring Boot', 'Node.js', 'Express', 'JWT', 'Kotlin'],
    evidence: ['suricato', 'finbot', 'ecommerce', 'compre-food']
  },
  {
    title: 'Banco de dados',
    requirement: 'Modelagem e persistência',
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'H2', 'Flyway', 'Sequelize'],
    evidence: ['suricato', 'finbot', 'sabetodo']
  }
];
