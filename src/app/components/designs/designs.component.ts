import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DESIGNS, DesignItem } from '../../data/designs.data';

@Component({
  selector: 'app-designs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './designs.component.html',
  styleUrl: './designs.component.css'
})
export class DesignsComponent {
  designs: DesignItem[] = DESIGNS;

  constructor(private sanitizer: DomSanitizer) {}

  safeUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
