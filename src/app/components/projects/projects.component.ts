import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FEATURED_PROJECTS, FeaturedProject } from '../../data/featured-projects.data';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  featured: FeaturedProject[] = FEATURED_PROJECTS;
}
