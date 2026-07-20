import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShellComponent } from '../../../shared/shell/shell.component';
import { ConversationService, ConversationListItem } from '../../../core/services/conversation.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { Router } from '@angular/router';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, ShellComponent, MatCardModule, MatButtonModule, MatIconModule, MatMenuModule],
  template: `
    <app-shell>
      <div class="history-container">
        <h1>Chat History</h1>
        <div class="history-grid">
          <mat-card *ngFor="let conv of conversations" class="history-card">
            <mat-card-header>
              <mat-icon mat-card-avatar>{{ conv.isPinned ? 'push_pin' : 'chat' }}</mat-icon>
              <mat-card-title>{{ conv.title }}</mat-card-title>
              <mat-card-subtitle>{{ conv.model }} · {{ conv.messageCount }} messages</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p class="last-updated">Last updated: {{ conv.updatedAt | date:'medium' }}</p>
            </mat-card-content>
            <mat-card-actions align="end">
              <button mat-button (click)="open(conv.id)">Open</button>
              <button mat-icon-button [matMenuTriggerFor]="menu">
                <mat-icon>more_vert</mat-icon>
              </button>
              <mat-menu #menu="matMenu">
                <button mat-menu-item (click)="togglePin(conv.id)">
                  <mat-icon>{{ conv.isPinned ? 'push_pin' : 'push_pin_outlined' }}</mat-icon>
                  <span>{{ conv.isPinned ? 'Unpin' : 'Pin' }}</span>
                </button>
                <button mat-menu-item (click)="deleteConv(conv.id)">
                  <mat-icon>delete</mat-icon> <span>Delete</span>
                </button>
              </mat-menu>
            </mat-card-actions>
          </mat-card>
        </div>
      </div>
    </app-shell>
  `,
  styles: [`
    .history-container { max-width: 1200px; margin: 0 auto; padding: 0 1.5rem; }
    h1 { font-size: 2rem; font-weight: 700; margin-bottom: 1.5rem; color: var(--text-color); }
    .history-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.25rem; }
    .history-card { background: var(--surface-color); border: 1px solid var(--border-color); border-radius: 16px; }
    .last-updated { color: var(--muted-color); font-size: 0.875rem; }
  `]
})
export class HistoryComponent {
  conversations: ConversationListItem[] = [];

  constructor(private convService: ConversationService, private router: Router) {
    this.load();
  }

  load(): void {
    this.convService.getAll().subscribe(list => this.conversations = list);
  }

  open(id: string): void {
    this.router.navigate(['/chat', id]);
  }

  togglePin(id: string): void {
    this.convService.togglePin(id).subscribe(() => this.load());
  }

  deleteConv(id: string): void {
    if (!confirm('Delete this conversation?')) return;
    this.convService.delete(id).subscribe(() => this.load());
  }
}
