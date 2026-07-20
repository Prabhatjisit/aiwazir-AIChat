import { Component, signal, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, MatInputModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="auth-form">
      <h2>Welcome back</h2>
      <p class="subtitle">Sign in to your AIWazir account</p>

      <mat-form-field appearance="outline" class="full-width">
        <mat-label>Email</mat-label>
        <input matInput type="email" formControlName="email" placeholder="you@company.com">
      </mat-form-field>

      <mat-form-field appearance="outline" class="full-width">
        <mat-label>Password</mat-label>
        <input matInput [type]="hidePassword() ? 'password' : 'text'" formControlName="password">
        <button type="button" mat-icon-button matSuffix (click)="hidePassword.set(!hidePassword())">
          <mat-icon>{{ hidePassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
        </button>
      </mat-form-field>

      <button type="button" mat-stroked-button class="full-width demo-btn" (click)="fillDemoCredentials()" matTooltip="Auto-fill default credentials">
        <mat-icon>auto_fix_high</mat-icon> Use Demo Credentials
      </button>

      <div class="form-actions">
        <a routerLink="/forgot-password" class="forgot-link">Forgot password?</a>
      </div>

      <button mat-flat-button color="primary" class="full-width submit-btn" [disabled]="form.invalid || loading()">
        <span *ngIf="!loading()">Sign In</span>
        <mat-spinner *ngIf="loading()" diameter="20"></mat-spinner>
      </button>

      <p class="switch-text">Don't have an account? <a routerLink="/register">Create one</a></p>
    </form>
  `,
  styles: [`
    .auth-form { display: flex; flex-direction: column; gap: 0.75rem; }
    h2 { margin: 0; font-size: 1.75rem; font-weight: 700; color: var(--text-color); }
    .subtitle { margin: 0 0 0.5rem; color: var(--muted-color); font-size: 0.95rem; }
    .full-width { width: 100%; }
    .form-actions { display: flex; justify-content: flex-end; }
    .forgot-link { color: #2563EB; font-size: 0.875rem; text-decoration: none; }
    .submit-btn { height: 48px; border-radius: 12px; font-weight: 600; }
    .demo-btn { height: 44px; border-radius: 12px; font-weight: 500; }
    .switch-text { text-align: center; font-size: 0.875rem; color: var(--muted-color); margin-top: 1rem; }
    .switch-text a { color: #2563EB; font-weight: 500; text-decoration: none; }
  `]
})
export class LoginComponent implements OnInit {
  private readonly defaultEmail = environment.defaultCredentials.email;
  private readonly defaultPassword = environment.defaultCredentials.password;

  form = this.fb.group({
    email: [this.defaultEmail, [Validators.required, Validators.email]],
    password: [this.defaultPassword, [Validators.required, Validators.minLength(8)]]
  });

  loading = signal(false);
  hidePassword = signal(true);

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    localStorage.setItem('aiwazir.defaultCredentials', JSON.stringify({
      email: this.defaultEmail,
      password: this.defaultPassword
    }));
  }

  fillDemoCredentials(): void {
    this.form.patchValue({ email: this.defaultEmail, password: this.defaultPassword });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    const { email, password } = this.form.value;
    this.auth.login(email!, password!).subscribe({
      next: res => {
        this.auth.setAuth(res);
        this.loading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: () => this.loading.set(false)
    });
  }
}
