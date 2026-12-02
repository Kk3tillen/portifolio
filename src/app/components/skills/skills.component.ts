import { Component } from '@angular/core';
import { SKILL_GROUPS, SkillGroup } from '../../data/skills.data';
import { FEATURED_PROJECTS } from '../../data/featured-projects.data';

interface EvidenceLink {
  id: string;
  title: string;
}

const PROJECT_TITLES = new Map(FEATURED_PROJECTS.map((p) => [p.id, p.title]));

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent {
  groups: (SkillGroup & { evidenceLinks: EvidenceLink[] })[] = SKILL_GROUPS.map((g) => ({
    ...g,
    evidenceLinks: g.evidence
      .filter((id) => PROJECT_TITLES.has(id))
      .map((id) => ({ id, title: PROJECT_TITLES.get(id)! }))
  }));
}
