import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AboutUsComponent } from '../../about-us/about-us.component';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterOutlet, AboutUsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  constructor() {}
}
