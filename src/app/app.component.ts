import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly title = 'Natan Mini Market';
  readonly currentYear = new Date().getFullYear();
}
