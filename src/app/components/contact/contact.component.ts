import { Component } from '@angular/core';
import { PROFILE } from '../../data/profile.data';
import { SocialLinksComponent } from '../social-links/social-links.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [SocialLinksComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  profile = PROFILE;
  year = new Date().getFullYear();
}
