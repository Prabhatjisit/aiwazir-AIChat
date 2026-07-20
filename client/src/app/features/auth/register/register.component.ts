import { Component, signal } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, MatInputModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="auth-form">
      <h2>Create account</h2>
      <p class="subtitle">Start your AI journey with AIWazir</p>

      <div class="name-row">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>First name</mat-label>
          <input matInput formControlName="firstName">
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Last name</mat-label>
          <input matInput formControlName="lastName">
        </mat-form-field>
      </div>

      <mat-form-field appearance="outline" class="full-width">
        <mat-label>Email</mat-label>
        <input matInput type="email" formControlName="email">
      </mat-form-field>

      <mat-form-field appearance="outline" class="full-width">
        <mat-label>Password</mat-label>
        <input matInput [type]="hidePassword() ? 'password' : 'text'" formControlName="password">
        <button type="button" mat-icon-button matSuffix (click)="hidePassword.set(!hidePassword())">
          <mat-icon>{{ hidePassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
        </button>
      </mat-form-field>

      <button mat-flat-button color="primary" class="full-width submit-btn" [disabled]="form.invalid || loading()">
        <span *ngIf="!loading()">Create Account</span>
        <mat-spinner *ngIf="loading()" diameter="20"></mat-spinner>
      </button>

      <p class="switch-text">Already have an account? <a routerLink="/login">Sign in</a></p>
    </form>
  `,
  styles: [`
    .auth-form { display: flex; flex-direction: column; gap: 0.75rem; }
    h2 { margin: 0; font-size: 1.75rem; font-weight: 700; color: var(--text-color); }
    .subtitle { margin: 0 0 0.5rem; color: var(--muted-color); font-size: 0.95rem; }
    .name-row { display: flex; gap: 0.75rem; }
    .full-width { width: 100%; }
    .submit-btn { height: 48px; border-radius: 12px; font-weight: 600; }
    .switch-text { text-align: center; font-size: 0.875rem; color: var(--muted-color); margin-top: 1rem; }
    .switch-text a { color: #2563EB; font-weight: 500; text-decoration: none; }
  `]
})
export class RegisterComponent {
  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]]
  });

  loading = signal(false);
  hidePassword = signal(true);

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.auth.register(this.form.value as any).subscribe({
      next: res => {
        this.auth.setAuth(res);
        this.loading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: () => this.loading.set(false)
    });
  }
}
