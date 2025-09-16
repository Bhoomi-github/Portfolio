import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'], // fixed typo: styleUrls, not styleUrl
})
export class FooterComponent {
  constructor(private router: Router) {}

  scrollToService(path: string, fragmentId: string) {
    this.router.navigate([path]).then(() => {
      setTimeout(() => {
        const el = document.getElementById(fragmentId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 50);
    });
  }
}
