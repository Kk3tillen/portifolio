import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  bullets: string[];
  tech: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css'
})
export class ExperienceComponent {
  items: ExperienceItem[] = [
    {
      role: 'Desenvolvedora Mobile Junior',
      org: 'Gertec',
      period: '11/2024 — atualmente',
      bullets: [
        'Desenvolvimento de aplicações mobile voltadas para meios de pagamento, com Java e Kotlin.',
        'Melhoria contínua e manutenção de aplicações MDM já existentes, com foco em estabilidade, desempenho e confiabilidade em produção.',
        'Organização das tarefas com metodologias ágeis combinadas: Scrum e Kanban.'
      ],
      tech: ['Android Studio', 'Java', 'Kotlin', 'JavaScript', 'ExpressJS', 'Angular']
    },
    {
      role: 'Desenvolvedora Mobile',
      org: 'IFRN',
      period: '2022 — 2023',
      bullets: [
        'Desenvolvedora Android Native no projeto "Aplicativo Gamificado para a Aprendizagem de Tarefas Comunicativas em Espanhol".',
        'Responsável pelo servidor com Apache Tomcat, pelas interfaces no Android Studio e pelo design completo do app no Figma.',
        'Participação ativa na elaboração de diagramas UML e na modelagem do banco de dados, do modelo conceitual à implementação física.'
      ],
      tech: ['Eclipse', 'Apache Tomcat', 'MySQL Workbench', 'Java', 'Figma', 'Android Studio']
    },
    {
      role: 'Monitoria de Programação Estruturada e OO',
      org: 'IFRN',
      period: '2022 — 2023 (5 meses)',
      bullets: [
        'Encontros presenciais e remotos para tirar dúvidas de alunos em PEOO e Algoritmos, em Java.',
        'Apoio em sala de aula aos professores das disciplinas.',
        'Produção de materiais digitais de apoio para as aulas e monitoria.'
      ],
      tech: ['Java', 'Didática', 'Materiais de estudo']
    }
  ];
}
