import { Component, Input } from '@angular/core';
import { PROFILE } from '../../data/profile.data';

@Component({
  selector: 'app-social-links',
  standalone: true,
  imports: [],
  templateUrl: './social-links.component.html',
  styleUrl: './social-links.component.css'
})
export class SocialLinksComponent {
  /** 'sm' para o hero, 'md' para a seção de contato. */
  @Input() size: 'sm' | 'md' = 'sm';
  /** Mostra o link de e-mail junto com as redes. */
  @Input() showEmail = true;

  profile = PROFILE;
  copied = false;

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.copied = true;
      setTimeout(() => (this.copied = false), 2500);
    } catch {
      // clipboard indisponível — o link mailto ainda funciona normalmente
    }
  }
}
