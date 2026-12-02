import { Component, OnDestroy, OnInit } from '@angular/core';
import { PROFILE } from '../../data/profile.data';
import { SocialLinksComponent } from '../social-links/social-links.component';

const GREETING = 'Olá, meu nome é';
const TYPE_SPEED_MS = 70;

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [SocialLinksComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent implements OnInit, OnDestroy {
  profile = PROFILE;
  greeting = GREETING;
  typedGreeting = '';
  private timer?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      this.typedGreeting = GREETING;
      return;
    }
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
