import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShellComponent } from '../../shared/shell/shell.component';
import { ThemeService } from '../../core/services/theme.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, ShellComponent, FormsModule, MatCardModule, MatButtonModule, MatIconModule, MatSlideToggleModule, MatFormFieldModule, MatSelectModule],
  template: `
    <app-shell>
      <div class="settings-container">
        <h1>Settings</h1>
        <div class="settings-grid">
          <mat-card class="setting-card">
            <mat-card-header>
              <mat-card-title>Appearance</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="setting-row">
                <span>Dark mode</span>
                <mat-slide-toggle [checked]="theme.darkMode()" (change)="theme.toggle()"></mat-slide-toggle>
              </div>
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Language</mat-label>
                <mat-select [(ngModel)]="language">
                  <mat-option value="en">English</mat-option>
                  <mat-option value="es">Spanish</mat-option>
                  <mat-option value="fr">French</mat-option>
                  <mat-option value="hi">Hindi</mat-option>
                </mat-select>
              </mat-form-field>
            </mat-card-content>
          </mat-card>

          <mat-card class="setting-card">
            <mat-card-header>
              <mat-card-title>Notifications</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="setting-row" *ngFor="let n of notifications">
                <span>{{ n.label }}</span>
                <mat-slide-toggle [checked]="n.enabled"></mat-slide-toggle>
              </div>
            </mat-card-content>
          </mat-card>

          <mat-card class="setting-card">
            <mat-card-header>
              <mat-card-title>Keyboard Shortcuts</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="shortcut-row" *ngFor="let s of shortcuts">
                <span>{{ s.action }}</span>
                <kbd>{{ s.key }}</kbd>
              </div>
            </mat-card-content>
          </mat-card>
        </div>
      </div>
    </app-shell>
  `,
  styles: [`
    .settings-container { max-width: 900px; margin: 0 auto; padding: 0 1.5rem; }
    h1 { font-size: 2rem; font-weight: 700; margin-bottom: 1.5rem; color: var(--text-color); }
    .settings-grid { display: grid; gap: 1.5rem; }
    .setting-card { background: var(--surface-color); border: 1px solid var(--border-color); border-radius: 16px; }
    .setting-row { display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 0; color: var(--text-color); }
    .shortcut-row { display: flex; justify-content: space-between; padding: 0.5rem 0; color: var(--text-color); border-bottom: 1px solid var(--border-color); }
    kbd { background: var(--bg-color); border: 1px solid var(--border-color); border-radius: 6px; padding: 0.2rem 0.5rem; font-family: monospace; font-size: 0.85rem; }
    .full-width { width: 100%; margin-top: 1rem; }
  `]
})
export class SettingsComponent {
  language = 'en';
  notifications = [
    { label: 'Email notifications', enabled: true },
    { label: 'Push notifications', enabled: false },
    { label: 'Marketing emails', enabled: false }
  ];
  shortcuts = [
    { action: 'New chat', key: 'Ctrl + N' },
    { action: 'Send message', key: 'Enter' },
    { action: 'Stop generation', key: 'Esc' },
    { action: 'Toggle sidebar', key: 'Ctrl + B' }
  ];

  constructor(public theme: ThemeService) {}
}
