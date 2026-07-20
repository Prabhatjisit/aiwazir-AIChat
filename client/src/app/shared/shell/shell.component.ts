import { Component, computed } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ThemeService } from '../../core/services/theme.service';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule, MatIconModule, MatMenuModule, MatBadgeModule],
  template: `
    <div class="shell">
      <mat-toolbar class="topbar">
        <div class="brand" routerLink="/dashboard">
          <div class="logo">A</div>
          <span class="brand-name">AIWazir</span>
        </div>
        <div class="spacer"></div>
        <nav class="nav-links">
          <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
          <a routerLink="/chat" routerLinkActive="active">AI Chat</a>
          <a routerLink="/history" routerLinkActive="active">History</a>
        </nav>
        <div class="actions">
          <button mat-icon-button (click)="theme.toggle()" [attr.aria-label]="'Toggle theme'">
            <mat-icon>{{ theme.darkMode() ? 'light_mode' : 'dark_mode' }}</mat-icon>
          </button>
          <button mat-icon-button [matBadge]="3" matBadgeColor="accent">
            <mat-icon>notifications</mat-icon>
          </button>
          <button mat-button [matMenuTriggerFor]="userMenu" class="user-menu-btn">
            <div class="avatar">{{ initials() }}</div>
            <span class="user-name">{{ auth.currentUser()?.firstName }} {{ auth.currentUser()?.lastName }}</span>
            <mat-icon>expand_more</mat-icon>
          </button>
          <mat-menu #userMenu="matMenu">
            <a mat-menu-item routerLink="/profile">
              <mat-icon>person</mat-icon> Profile
            </a>
            <a mat-menu-item routerLink="/settings">
              <mat-icon>settings</mat-icon> Settings
            </a>
            <a mat-menu-item routerLink="/admin" *ngIf="auth.isAdmin()">
              <mat-icon>admin_panel_settings</mat-icon> Admin
            </a>
            <button mat-menu-item (click)="logout()">
              <mat-icon>logout</mat-icon> Logout
            </button>
          </mat-menu>
        </div>
      </mat-toolbar>

      <main class="content">
        <ng-content></ng-content>
      </main>
    </div>
  `,
  styles: [`
    .shell { display: flex; flex-direction: column; min-height: 100vh; background: var(--bg-color); }
    .topbar { position: fixed; top: 0; left: 0; right: 0; z-index: 100; height: 64px; background: rgba(var(--surface-rgb), 0.85); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border-color); padding: 0 1.5rem; }
    .brand { display: flex; align-items: center; gap: 0.75rem; cursor: pointer; }
    .logo { width: 36px; height: 36px; border-radius: 10px; background: linear-gradient(135deg, #2563EB, #14B8A6); color: white; display: flex; align-items: center; justify-content: center; font-weight: 700; }
    .brand-name { font-weight: 700; font-size: 1.25rem; color: var(--text-color); }
    .spacer { flex: 1; }
    .nav-links { display: flex; gap: 0.5rem; }
    .nav-links a { color: var(--muted-color); text-decoration: none; padding: 0.5rem 0.75rem; border-radius: 8px; font-weight: 500; transition: 0.2s; }
    .nav-links a:hover, .nav-links a.active { color: var(--text-color); background: var(--surface-hover); }
    .actions { display: flex; align-items: center; gap: 0.25rem; }
    .user-menu-btn { display: flex; align-items: center; gap: 0.5rem; padding-left: 0.5rem; }
    .avatar { width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg, #2563EB, #14B8A6); color: white; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 600; }
    .user-name { color: var(--text-color); font-weight: 500; }
    .content { padding-top: 80px; padding-bottom: 2rem; flex: 1; }

    @media (max-width: 768px) {
      .nav-links { display: none; }
    }
  `]
})
export class ShellComponent {
  initials = computed(() => {
    const u = this.auth.currentUser();
    if (!u) return '';
    return `${u.firstName[0] || ''}${u.lastName[0] || ''}`.toUpperCase();
  });

  constructor(public auth: AuthService, public theme: ThemeService, private router: Router) {}

  logout(): void {
    this.auth.logout();
  }
}
