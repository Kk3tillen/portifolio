import { Component } from '@angular/core';
import { PROFILE } from '../../data/profile.data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  profile = PROFILE;
}
