import { Component } from '@angular/core';

const EMAIL = 'kketillen4@gmail.com';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  year = new Date().getFullYear();
  email = EMAIL;
  copied = false;

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(EMAIL);
      this.copied = true;
      setTimeout(() => (this.copied = false), 2500);
    } catch {
      // clipboard indisponível — o link mailto ainda funciona normalmente
    }
  }
}
