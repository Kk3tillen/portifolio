import { Component } from '@angular/core';
import { PROFILE } from '../../data/profile.data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  resumeUrl = PROFILE.resumeUrl;
}
