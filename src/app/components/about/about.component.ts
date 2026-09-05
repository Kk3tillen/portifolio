import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
  export class AboutComponent {
    stack = [
      'Kotlin', 'Java', 'Angular', 'TypeScript', 'HTML', 'JavaScript', 
      'Spring Boot', 'React', 'Node.js', 'MySQL', 'Git', "GitHub", "GitLab", 'Figma', 'AWS S3'
    ];
  }
