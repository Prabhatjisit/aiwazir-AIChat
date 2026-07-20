import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from './core/services/theme.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  template: `
    <div class="app-root" [class.dark-theme]="theme.darkMode()">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .app-root { min-height: 100vh; background: var(--bg-color); color: var(--text-color); }
  `]
})
export class AppComponent {
  constructor(public theme: ThemeService) {}
}
