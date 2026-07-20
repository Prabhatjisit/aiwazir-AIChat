import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="auth-layout">
      <div class="auth-card">
        <div class="brand">
          <div class="logo">A</div>
          <div class="brand-text">
            <h1>AIWazir</h1>
            <p>Enterprise AI Solutions for Modern Businesses</p>
          </div>
        </div>
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
  styles: [`
    .auth-layout { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, var(--bg-color) 0%, var(--surface-color) 100%); padding: 2rem; }
    .auth-card { width: 100%; max-width: 440px; background: var(--surface-color); border: 1px solid var(--border-color); border-radius: 24px; padding: 2.5rem; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25); }
    .brand { display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem; }
    .logo { width: 48px; height: 48px; border-radius: 12px; background: linear-gradient(135deg, #2563EB, #14B8A6); display: flex; align-items: center; justify-content: center; color: white; font-weight: 700; font-size: 1.25rem; }
    .brand-text h1 { margin: 0; font-size: 1.5rem; font-weight: 700; color: var(--text-color); }
    .brand-text p { margin: 0.25rem 0 0; font-size: 0.875rem; color: var(--muted-color); }
  `]
})
export class AuthLayoutComponent {}
