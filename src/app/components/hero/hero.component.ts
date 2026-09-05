import { Component, OnDestroy, OnInit } from '@angular/core';

const GREETING = 'Olá, meu nome é';
const TYPE_SPEED_MS = 70;
const EMAIL = 'kketillen4@gmail.com';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent implements OnInit, OnDestroy {
  typedGreeting = '';
  email = EMAIL;
  copied = false;
  private timer?: ReturnType<typeof setInterval>;

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(EMAIL);
      this.copied = true;
      setTimeout(() => (this.copied = false), 2500);
    } catch {
      // clipboard indisponível — o link mailto ainda funciona normalmente
    }
  }

  ngOnInit(): void {
    let i = 0;
    this.timer = setInterval(() => {
      i++;
      this.typedGreeting = GREETING.slice(0, i);
      if (i >= GREETING.length) {
        clearInterval(this.timer);
      }
    }, TYPE_SPEED_MS);
  }

  ngOnDestroy(): void {
    clearInterval(this.timer);
  }
}
