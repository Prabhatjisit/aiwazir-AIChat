import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShellComponent } from '../../shared/shell/shell.component';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Chart, ChartConfiguration } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, ShellComponent, MatCardModule, MatIconModule, BaseChartDirective],
  template: `
    <app-shell>
      <div class="dashboard-container">
        <h1>Dashboard</h1>
        <div class="stats-grid">
          <mat-card class="stat-card" *ngFor="let stat of stats()">
            <mat-card-content>
              <div class="stat-icon" [style.background]="stat.gradient">
                <mat-icon>{{ stat.icon }}</mat-icon>
              </div>
              <div class="stat-info">
                <p class="stat-label">{{ stat.label }}</p>
                <h2 class="stat-value">{{ stat.value }}</h2>
              </div>
            </mat-card-content>
          </mat-card>
        </div>

        <div class="charts-row">
          <mat-card class="chart-card">
            <mat-card-header>
              <mat-card-title>Monthly Usage</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <canvas baseChart [data]="usageChartData" [options]="usageChartOptions" type="line"></canvas>
            </mat-card-content>
          </mat-card>

          <mat-card class="chart-card">
            <mat-card-header>
              <mat-card-title>API Usage</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <canvas baseChart [data]="apiChartData" [options]="apiChartOptions" type="doughnut"></canvas>
            </mat-card-content>
          </mat-card>
        </div>
      </div>
    </app-shell>
  `,
  styles: [`
    .dashboard-container { max-width: 1200px; margin: 0 auto; padding: 0 1.5rem; }
    h1 { font-size: 2rem; font-weight: 700; margin-bottom: 1.5rem; color: var(--text-color); }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.25rem; margin-bottom: 1.5rem; }
    .stat-card mat-card-content { display: flex; align-items: center; gap: 1rem; padding: 1.5rem; }
    .stat-icon { width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: white; }
    .stat-icon mat-icon { font-size: 24px; width: 24px; height: 24px; }
    .stat-label { margin: 0; color: var(--muted-color); font-size: 0.875rem; }
    .stat-value { margin: 0.25rem 0 0; font-size: 1.75rem; font-weight: 700; color: var(--text-color); }
    .charts-row { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; }
    .chart-card { padding: 1rem; }
    .chart-card canvas { min-height: 300px; }
    @media (max-width: 992px) { .charts-row { grid-template-columns: 1fr; } }
  `]
})
export class DashboardComponent implements OnInit {
  stats = signal([
    { label: 'Total Chats', value: '24', icon: 'chat', gradient: 'linear-gradient(135deg, #2563EB, #3B82F6)' },
    { label: 'AI Tokens Used', value: '142.5K', icon: 'token', gradient: 'linear-gradient(135deg, #14B8A6, #2DD4BF)' },
    { label: 'Documents Uploaded', value: '12', icon: 'upload_file', gradient: 'linear-gradient(135deg, #8B5CF6, #A78BFA)' },
    { label: 'Storage Used', value: '456 MB', icon: 'storage', gradient: 'linear-gradient(135deg, #F59E0B, #FBBF24)' }
  ]);

  usageChartData: ChartConfiguration['data'] = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      { label: 'Tokens', data: [12000, 19000, 15000, 25000, 22000, 34000], borderColor: '#2563EB', backgroundColor: 'rgba(37, 99, 235, 0.1)', tension: 0.4, fill: true },
      { label: 'Chats', data: [15, 22, 18, 30, 28, 42], borderColor: '#14B8A6', backgroundColor: 'rgba(20, 184, 166, 0.1)', tension: 0.4, fill: true }
    ]
  };

  usageChartOptions: ChartConfiguration['options'] = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } };

  apiChartData: ChartConfiguration['data'] = {
    labels: ['GPT', 'Claude', 'Gemini', 'Llama'],
    datasets: [{ data: [45, 25, 20, 10], backgroundColor: ['#2563EB', '#14B8A6', '#8B5CF6', '#F59E0B'] }]
  };

  apiChartOptions: ChartConfiguration['options'] = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } };

  ngOnInit(): void {}
}
