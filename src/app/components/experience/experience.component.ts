import { Component } from '@angular/core';
import { EXPERIENCE, ExperienceItem } from '../../data/experience.data';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css'
})
export class ExperienceComponent {
  items: ExperienceItem[] = EXPERIENCE;
}
