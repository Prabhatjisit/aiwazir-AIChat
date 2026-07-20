import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShellComponent } from '../../shared/shell/shell.component';
import { AuthService } from '../../core/services/auth.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { computed } from '@angular/core';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ShellComponent, MatCardModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule],
  template: `
    <app-shell>
      <div class="profile-container">
        <h1>Profile</h1>
        <div class="profile-layout">
          <mat-card class="profile-card">
            <div class="avatar-large">{{ initials() }}</div>
            <mat-card-content>
              <h2>{{ auth.currentUser()?.firstName }} {{ auth.currentUser()?.lastName }}</h2>
              <p class="email">{{ auth.currentUser()?.email }}</p>
              <span class="badge" [class.admin]="auth.isAdmin()">{{ auth.currentUser()?.role }}</span>
              <span class="badge plan">{{ auth.currentUser()?.subscriptionPlan }}</span>
            </mat-card-content>
          </mat-card>

          <mat-card class="details-card">
            <mat-card-header>
              <mat-card-title>Personal Information</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="form-grid">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>First Name</mat-label>
                  <input matInput [value]="auth.currentUser()?.firstName">
                </mat-form-field>
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Last Name</mat-label>
                  <input matInput [value]="auth.currentUser()?.lastName">
                </mat-form-field>
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Email</mat-label>
                  <input matInput [value]="auth.currentUser()?.email" disabled>
                </mat-form-field>
              </div>
            </mat-card-content>
            <mat-card-actions align="end">
              <button mat-flat-button color="primary">Save Changes</button>
            </mat-card-actions>
          </mat-card>
        </div>
      </div>
    </app-shell>
  `,
  styles: [`
    .profile-container { max-width: 900px; margin: 0 auto; padding: 0 1.5rem; }
    h1 { font-size: 2rem; font-weight: 700; margin-bottom: 1.5rem; color: var(--text-color); }
    .profile-layout { display: grid; grid-template-columns: 320px 1fr; gap: 1.5rem; }
    .profile-card { text-align: center; padding: 2rem; background: var(--surface-color); border: 1px solid var(--border-color); border-radius: 16px; }
    .avatar-large { width: 96px; height: 96px; border-radius: 50%; background: linear-gradient(135deg, #2563EB, #14B8A6); color: white; display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: 700; margin: 0 auto 1.5rem; }
    .profile-card h2 { margin: 0; color: var(--text-color); }
    .email { color: var(--muted-color); margin: 0.5rem 0 1rem; }
    .badge { display: inline-block; padding: 0.35rem 0.75rem; border-radius: 999px; background: var(--bg-color); color: var(--text-color); font-size: 0.75rem; font-weight: 600; margin: 0.25rem; border: 1px solid var(--border-color); }
    .badge.admin { background: linear-gradient(135deg, #2563EB, #14B8A6); color: white; border: none; }
    .badge.plan { background: #F59E0B; color: #0F172A; border: none; }
    .details-card { background: var(--surface-color); border: 1px solid var(--border-color); border-radius: 16px; }
    .form-grid { display: grid; gap: 1rem; }
    .full-width { width: 100%; }
    @media (max-width: 768px) { .profile-layout { grid-template-columns: 1fr; } }
  `]
})
export class ProfileComponent {
  initials = computed(() => {
    const u = this.auth.currentUser();
    if (!u) return 'U';
    return `${u.firstName[0] || ''}${u.lastName[0] || ''}`.toUpperCase();
  });

  constructor(public auth: AuthService) {}
}
