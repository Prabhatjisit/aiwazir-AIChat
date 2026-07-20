import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShellComponent } from '../../shared/shell/shell.component';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { Chart, ChartConfiguration } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, ShellComponent, MatCardModule, MatButtonModule, MatIconModule, MatTableModule, MatChipsModule, BaseChartDirective],
  template: `
    <app-shell>
      <div class="admin-container">
        <h1>Admin Dashboard</h1>

        <div class="stats-grid">
          <mat-card class="stat-card" *ngFor="let stat of stats">
            <mat-card-content>
              <mat-icon class="stat-icon" [style.color]="stat.color">{{ stat.icon }}</mat-icon>
              <div>
                <p class="stat-label">{{ stat.label }}</p>
                <h2 class="stat-value">{{ stat.value }}</h2>
              </div>
            </mat-card-content>
          </mat-card>
        </div>

        <div class="admin-grid">
          <mat-card class="admin-card">
            <mat-card-header>
              <mat-card-title>Users</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <table mat-table [dataSource]="users" class="admin-table">
                <ng-container matColumnDef="email">
                  <th mat-header-cell *matHeaderCellDef>Email</th>
                  <td mat-cell *matCellDef="let user">{{ user.email }}</td>
                </ng-container>
                <ng-container matColumnDef="role">
                  <th mat-header-cell *matHeaderCellDef>Role</th>
                  <td mat-cell *matCellDef="let user">
                    <mat-chip-set>
                      <mat-chip [class.admin]="user.role === 'Admin'">{{ user.role }}</mat-chip>
                    </mat-chip-set>
                  </td>
                </ng-container>
                <tr mat-header-row *matHeaderRowDef="['email', 'role']"></tr>
                <tr mat-row *matRowDef="let row; columns: ['email', 'role'];"></tr>
              </table>
            </mat-card-content>
          </mat-card>

          <mat-card class="admin-card">
            <mat-card-header>
              <mat-card-title>Plan Distribution</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <canvas baseChart [data]="planChartData" [options]="planChartOptions" type="bar"></canvas>
            </mat-card-content>
          </mat-card>
        </div>
      </div>
    </app-shell>
  `,
  styles: [`
    .admin-container { max-width: 1200px; margin: 0 auto; padding: 0 1.5rem; }
    h1 { font-size: 2rem; font-weight: 700; margin-bottom: 1.5rem; color: var(--text-color); }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.25rem; margin-bottom: 1.5rem; }
    .stat-card mat-card-content { display: flex; align-items: center; gap: 1rem; padding: 1.5rem; }
    .stat-icon { width: 40px; height: 40px; font-size: 28px; display: flex; align-items: center; justify-content: center; }
    .stat-label { margin: 0; color: var(--muted-color); font-size: 0.875rem; }
    .stat-value { margin: 0.25rem 0 0; font-size: 1.5rem; font-weight: 700; color: var(--text-color); }
    .admin-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; }
    .admin-card { background: var(--surface-color); border: 1px solid var(--border-color); border-radius: 16px; }
    .admin-table { width: 100%; background: transparent; }
    .admin-table th { color: var(--muted-color); }
    .admin-table td { color: var(--text-color); }
    mat-chip.admin { background: #2563EB; color: white; }
    @media (max-width: 992px) { .admin-grid { grid-template-columns: 1fr; } }
  `]
})
export class AdminComponent {
  stats = [
    { label: 'Total Users', value: '1,245', icon: 'people', color: '#2563EB' },
    { label: 'Active Users', value: '892', icon: 'online_prediction', color: '#14B8A6' },
    { label: 'Total Tokens', value: '4.2M', icon: 'token', color: '#8B5CF6' },
    { label: 'Documents', value: '3,120', icon: 'upload_file', color: '#F59E0B' }
  ];

  users = [
    { email: 'admin@aiwazir.com', role: 'Admin' },
    { email: 'user@example.com', role: 'User' },
    { email: 'pro@example.com', role: 'User' }
  ];

  planChartData: ChartConfiguration['data'] = {
    labels: ['Free', 'Basic', 'Pro', 'Enterprise'],
    datasets: [{ data: [540, 320, 280, 105], backgroundColor: ['#94A3B8', '#2563EB', '#14B8A6', '#F59E0B'] }]
  };

  planChartOptions: ChartConfiguration['options'] = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } };
}
