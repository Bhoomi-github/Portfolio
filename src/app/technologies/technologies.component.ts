import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-technologies',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './technologies.component.html',
  styleUrls: ['./technologies.component.css'],
})
export class TechnologiesComponent {
  activeSection: string = 'backend'; // default

  constructor(private router: Router) {
    // Detect URL fragment change
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        const fragment = this.router.parseUrl(this.router.url).fragment;
        this.activeSection = fragment || 'backend';
      }
    });
  }

  // Optional: set active on click (for SPA without full reload)
  setActive(section: string) {
    this.activeSection = section;
  }
}
