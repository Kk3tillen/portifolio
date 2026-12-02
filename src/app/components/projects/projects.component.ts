import { Component } from '@angular/core';
import {
  CATEGORY_LABELS,
  FEATURED_PROJECTS,
  FeaturedProject,
  ProjectCategory
} from '../../data/featured-projects.data';

type Filter = ProjectCategory | 'all';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  readonly filters: { value: Filter; label: string; count: number }[] = [
    { value: 'all', label: 'Todos', count: FEATURED_PROJECTS.length },
    ...(Object.keys(CATEGORY_LABELS) as ProjectCategory[]).map((c) => ({
      value: c,
      label: CATEGORY_LABELS[c],
      count: FEATURED_PROJECTS.filter((p) => p.category === c).length
    }))
  ];

  readonly categoryLabels = CATEGORY_LABELS;
  active: Filter = 'all';

  /** Destaques primeiro, mantendo a ordem do arquivo de dados entre os demais. */
  private readonly ordered: FeaturedProject[] = [
    ...FEATURED_PROJECTS.filter((p) => p.highlight),
    ...FEATURED_PROJECTS.filter((p) => !p.highlight)
  ];

  get visible(): FeaturedProject[] {
    return this.active === 'all' ? this.ordered : this.ordered.filter((p) => p.category === this.active);
  }

  select(filter: Filter): void {
    this.active = filter;
  }
}
