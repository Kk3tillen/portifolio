import { Component } from '@angular/core';
import { ACHIEVEMENTS, EDUCATION } from '../../data/education.data';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [],
  templateUrl: './education.component.html',
  styleUrl: './education.component.css'
})
export class EducationComponent {
  education = EDUCATION;
  achievements = ACHIEVEMENTS;
}
