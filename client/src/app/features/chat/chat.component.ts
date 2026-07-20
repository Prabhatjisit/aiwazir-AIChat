import { Component, OnInit, signal, viewChild, ElementRef, AfterViewInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ShellComponent } from '../../shared/shell/shell.component';
import { ConversationService, Conversation, ConversationListItem, ConversationDetail, Message } from '../../core/services/conversation.service';
import { ChatSignalRService, ChatStreamChunk } from '../../core/services/chat-signalr.service';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { marked } from 'marked';
import * as DOMPurify from 'dompurify';
import { findLast } from './utils';
import { Subscription } from 'rxjs';

export const AI_MODELS = [
  { value: 'GPT', label: 'GPT', icon: 'psychology' },
  { value: 'Claude', label: 'Claude', icon: 'smart_toy' },
  { value: 'Gemini', label: 'Gemini', icon: 'auto_awesome' },
  { value: 'Groq', label: 'Groq', icon: 'flash_on' },
  { value: 'Llama', label: 'Llama', icon: 'chat' },
  { value: 'Mistral', label: 'Mistral', icon: 'wind_power' },
  { value: 'DeepSeek', label: 'DeepSeek', icon: 'search' },
  { value: 'Qwen', label: 'Qwen', icon: 'bolt' }
];

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [
    CommonModule, FormsModule, ShellComponent,
    MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule,
    MatSelectModule, MatMenuModule, MatProgressBarModule, MatTooltipModule, MatDialogModule
  ],
  template: `
    <app-shell>
      <div class="chat-page">
        <aside class="sidebar">
          <div class="sidebar-header">
            <button mat-flat-button color="primary" class="new-chat-btn" (click)="newChat()">
              <mat-icon>add</mat-icon> New chat
            </button>
            <div class="search-box">
              <mat-icon>search</mat-icon>
              <input type="text" placeholder="Search conversations" [(ngModel)]="searchQuery" (ngModelChange)="search()">
            </div>
          </div>

          <div class="conversation-list">
            <div class="conversation-item" *ngFor="let conv of filteredConversations()"
                 [class.active]="conv.id === currentConversationId()"
                 (click)="loadConversation(conv.id)">
              <mat-icon>{{ conv.isPinned ? 'push_pin' : 'chat_bubble' }}</mat-icon>
              <span class="conv-title">{{ conv.title }}</span>
              <button mat-icon-button [matMenuTriggerFor]="menu" (click)="$event.stopPropagation()">
                <mat-icon>more_vert</mat-icon>
              </button>
              <mat-menu #menu="matMenu">
                <button mat-menu-item (click)="togglePin(conv.id)">
                  <mat-icon>{{ conv.isPinned ? 'push_pin' : 'push_pin_outlined' }}</mat-icon>
                  <span>{{ conv.isPinned ? 'Unpin' : 'Pin' }}</span>
                </button>
                <button mat-menu-item (click)="rename(conv.id, conv.title)">
                  <mat-icon>edit</mat-icon> <span>Rename</span>
                </button>
                <button mat-menu-item (click)="deleteConversation(conv.id)">
                  <mat-icon>delete</mat-icon> <span>Delete</span>
                </button>
              </mat-menu>
            </div>
          </div>
        </aside>

        <section class="chat-area">
          <div class="messages" #messagesContainer (scroll)="onScroll()">
            <div class="empty-state" *ngIf="messages().length === 0">
              <div class="empty-content">
                <div class="empty-logo">A</div>
                <h2>How can I help you today?</h2>
                <p>Select a model, upload files, and start a conversation with AIWazir.</p>
                <div class="suggestions">
                  <button mat-stroked-button *ngFor="let s of suggestions" (click)="useSuggestion(s)">{{ s }}</button>
                </div>
              </div>
            </div>

            <div class="message" *ngFor="let msg of messages(); trackBy: trackById"
                 [class.user]="msg.role === 'user'" [class.assistant]="msg.role === 'assistant'">
              <div class="avatar">
                <span *ngIf="msg.role === 'user'">{{ userInitials() }}</span>
                <img *ngIf="msg.role === 'assistant'" src="assets/aiwazir-logo.svg" alt="AI" onerror="this.style.display='none'">
              </div>
              <div class="bubble">
                <div class="markdown" [innerHTML]="renderMarkdown(msg.content)"></div>
                <div class="message-actions" *ngIf="msg.role === 'assistant'">
                  <button mat-icon-button matTooltip="Copy" (click)="copy(msg.content)">
                    <mat-icon>content_copy</mat-icon>
                  </button>
                  <button mat-icon-button matTooltip="Regenerate" (click)="regenerate(msg)">
                    <mat-icon>replay</mat-icon>
                  </button>
                  <button mat-icon-button matTooltip="Speak" (click)="speak(msg.content)">
                    <mat-icon>volume_up</mat-icon>
                  </button>
                </div>
              </div>
            </div>

            <div class="typing" *ngIf="streaming()">
              <div class="dot"></div><div class="dot"></div><div class="dot"></div>
            </div>
          </div>

          <div class="input-area">
            <div class="input-card">
              <div class="model-toolbar">
                <mat-form-field appearance="outline" class="model-select">
                  <mat-label>Model</mat-label>
                  <mat-select [(ngModel)]="selectedModel">
                    <mat-option *ngFor="let m of models" [value]="m.value">
                      <mat-icon>{{ m.icon }}</mat-icon> {{ m.label }}
                    </mat-option>
                  </mat-select>
                </mat-form-field>

                <div class="upload-actions">
                  <input type="file" #fileInput hidden (change)="onFileSelected($event)" multiple accept=".pdf,.docx,.txt,.xlsx,.xls,image/*">
                  <button mat-icon-button matTooltip="Upload document" (click)="fileInput.click()">
                    <mat-icon>attach_file</mat-icon>
                  </button>
                  <button mat-icon-button matTooltip="Voice input" (click)="startVoice()">
                    <mat-icon>mic</mat-icon>
                  </button>
                </div>
              </div>

              <div class="file-chips" *ngIf="attachedFiles().length > 0">
                <span class="chip" *ngFor="let f of attachedFiles(); let i = index">
                  <mat-icon>{{ f.type.startsWith('image') ? 'image' : 'description' }}</mat-icon>
                  {{ f.name }}
                  <button mat-icon-button (click)="removeFile(i)"><mat-icon>close</mat-icon></button>
                </span>
              </div>

              <textarea class="prompt-input" rows="1" placeholder="Message AIWazir..."
                        [(ngModel)]="prompt" (keydown.enter)="send($event)"
                        (input)="autoGrow($event)" #promptInput></textarea>

              <div class="input-actions">
                <span class="hint">Shift + Enter for new line</span>
                <div class="spacer"></div>
                <button mat-icon-button color="warn" *ngIf="streaming()" (click)="stop()" matTooltip="Stop">
                  <mat-icon>stop</mat-icon>
                </button>
                <button mat-flat-button color="primary" (click)="send()" [disabled]="!prompt.trim() || streaming()">
                  <mat-icon>arrow_upward</mat-icon> Send
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </app-shell>
  `,
  styles: [`
    .chat-page { display: grid; grid-template-columns: 300px 1fr; height: calc(100vh - 64px); }
    .sidebar { border-right: 1px solid var(--border-color); background: var(--surface-color); display: flex; flex-direction: column; }
    .sidebar-header { padding: 1rem; border-bottom: 1px solid var(--border-color); }
    .new-chat-btn { width: 100%; border-radius: 12px; height: 44px; margin-bottom: 1rem; }
    .search-box { display: flex; align-items: center; gap: 0.5rem; background: var(--bg-color); border-radius: 10px; padding: 0.5rem 0.75rem; }
    .search-box input { border: none; background: transparent; outline: none; color: var(--text-color); width: 100%; }
    .conversation-list { flex: 1; overflow-y: auto; padding: 0.5rem; }
    .conversation-item { display: flex; align-items: center; gap: 0.5rem; padding: 0.6rem 0.75rem; border-radius: 10px; cursor: pointer; color: var(--text-color); transition: 0.15s; }
    .conversation-item:hover, .conversation-item.active { background: var(--surface-hover); }
    .conv-title { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.9rem; }
    .conversation-item mat-icon { font-size: 18px; width: 18px; height: 18px; color: var(--muted-color); }

    .chat-area { display: flex; flex-direction: column; background: var(--bg-color); }
    .messages { flex: 1; overflow-y: auto; padding: 1.5rem; }
    .empty-state { height: 100%; display: flex; align-items: center; justify-content: center; text-align: center; }
    .empty-logo { width: 64px; height: 64px; border-radius: 16px; background: linear-gradient(135deg, #2563EB, #14B8A6); color: white; display: flex; align-items: center; justify-content: center; font-size: 1.75rem; font-weight: 700; margin: 0 auto 1.5rem; }
    .empty-content h2 { color: var(--text-color); margin-bottom: 0.5rem; }
    .empty-content p { color: var(--muted-color); margin-bottom: 1.5rem; }
    .suggestions { display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: center; }
    .suggestions button { border-radius: 999px; padding: 0.5rem 1rem; }

    .message { display: flex; gap: 1rem; margin-bottom: 1.5rem; max-width: 900px; }
    .message.user { margin-left: auto; flex-direction: row-reverse; }
    .avatar { width: 36px; height: 36px; border-radius: 50%; background: var(--surface-color); display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 600; flex-shrink: 0; color: var(--text-color); overflow: hidden; }
    .avatar img { width: 100%; height: 100%; object-fit: cover; }
    .bubble { background: var(--surface-color); border: 1px solid var(--border-color); border-radius: 16px; padding: 1rem 1.25rem; line-height: 1.6; color: var(--text-color); min-width: 80px; }
    .message.user .bubble { background: linear-gradient(135deg, #2563EB, #1D4ED8); color: white; border: none; }
    .message-actions { display: flex; gap: 0.25rem; margin-top: 0.5rem; opacity: 0; transition: opacity 0.2s; }
    .message:hover .message-actions { opacity: 1; }
    .message-actions button { width: 28px; height: 28px; color: var(--muted-color); }

    .typing { display: flex; gap: 0.3rem; padding: 1rem 1.25rem; background: var(--surface-color); border-radius: 16px; width: 60px; }
    .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--muted-color); animation: bounce 1.2s infinite; }
    .dot:nth-child(2) { animation-delay: 0.2s; } .dot:nth-child(3) { animation-delay: 0.4s; }
    @keyframes bounce { 0%, 80%, 100% { transform: translateY(0); } 40% { transform: translateY(-6px); } }

    .input-area { padding: 1rem 1.5rem 1.5rem; }
    .input-card { background: var(--surface-color); border: 1px solid var(--border-color); border-radius: 20px; padding: 0.75rem 1rem; }
    .model-toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; }
    .model-select { width: 160px; font-size: 0.875rem; }
    .upload-actions { display: flex; }
    .prompt-input { width: 100%; min-height: 56px; max-height: 200px; border: none; background: transparent; color: var(--text-color); outline: none; resize: none; font-size: 1rem; line-height: 1.5; padding: 0.5rem 0; }
    .input-actions { display: flex; align-items: center; gap: 0.75rem; }
    .hint { font-size: 0.75rem; color: var(--muted-color); }
    .spacer { flex: 1; }
    .file-chips { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 0.5rem; }
    .chip { display: inline-flex; align-items: center; gap: 0.25rem; background: var(--bg-color); border: 1px solid var(--border-color); border-radius: 999px; padding: 0.25rem 0.75rem; font-size: 0.8rem; color: var(--text-color); }
    .chip button { width: 20px; height: 20px; }

    @media (max-width: 900px) {
      .chat-page { grid-template-columns: 1fr; }
      .sidebar { display: none; }
    }
  `]
})
export class ChatComponent implements OnInit, AfterViewInit {
  models = AI_MODELS;
  selectedModel = 'GPT';
  prompt = '';
  currentConversationId = signal<string | null>(null);
  messages = signal<Message[]>([]);
  streaming = signal(false);
  conversations = signal<ConversationListItem[]>([]);
  searchQuery = '';
  attachedFiles = signal<{ file: File; name: string; type: string }[]>([]);
  suggestions = [
    'Explain clean architecture',
    'Summarize my uploaded PDF',
    'Generate a marketing plan',
    'Debug this C# code'
  ];

  readonly messagesContainer = viewChild.required<ElementRef<HTMLDivElement>>('messagesContainer');
  readonly promptInput = viewChild.required<ElementRef<HTMLTextAreaElement>>('promptInput');
  private streamSub?: Subscription;

  userInitials = computed(() => 'U');
  filteredConversations = computed(() => {
    const q = this.searchQuery.toLowerCase();
    return this.conversations().filter(c => c.title.toLowerCase().includes(q));
  });

  constructor(
    private convService: ConversationService,
    private chatSignalR: ChatSignalRService,
    private route: ActivatedRoute,
    private router: Router,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadConversations();
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) this.loadConversation(id);
    });
    this.chatSignalR.connect().subscribe((chunk: ChatStreamChunk) => this.handleChunk(chunk));
  }

  ngAfterViewInit(): void {
    this.scrollToBottom();
  }

  loadConversations(): void {
    this.convService.getAll().subscribe((list: ConversationListItem[]) => this.conversations.set(list));
  }

  loadConversation(id: string): void {
    this.currentConversationId.set(id);
    this.convService.getById(id).subscribe((conv: ConversationDetail) => {
      this.messages.set(conv.messages);
      this.selectedModel = conv.model;
      this.scrollToBottom();
    });
  }

  newChat(): void {
    this.currentConversationId.set(null);
    this.messages.set([]);
    this.selectedModel = 'GPT';
    this.prompt = '';
    this.router.navigate(['/chat']);
  }

  send(event?: Event): void {
    if (event) {
      event.preventDefault();
      if ((event as KeyboardEvent).shiftKey) return;
    }
    const text = this.prompt.trim();
    if (!text || this.streaming()) return;

    const userMsg: Message = { id: crypto.randomUUID(), role: 'user', content: text, model: this.selectedModel, createdAt: new Date().toISOString() };
    this.messages.update(m => [...m, userMsg]);
    this.prompt = '';
    this.autoGrow({ target: this.promptInput().nativeElement } as any);
    this.streaming.set(true);
    this.scrollToBottom();

    this.chatSignalR.sendPrompt({
      conversationId: this.currentConversationId() || undefined,
      model: this.selectedModel,
      prompt: text,
      documentIds: [],
      imageIds: []
    });
  }

  handleChunk(chunk: ChatStreamChunk): void {
    if (chunk.error) {
      this.streaming.set(false);
      return;
    }
    if (chunk.done) {
      this.streaming.set(false);
      if (this.currentConversationId()) this.loadConversation(this.currentConversationId()!);
      else this.loadConversations();
      return;
    }
    this.messages.update(m => {
      const last = m[m.length - 1];
      if (last && last.role === 'assistant') {
        return [...m.slice(0, -1), { ...last, content: last.content + chunk.chunk }];
      }
      return [...m, { id: crypto.randomUUID(), role: 'assistant', content: chunk.chunk, model: this.selectedModel, createdAt: new Date().toISOString() }];
    });
    this.scrollToBottom();
  }

  stop(): void {
    this.chatSignalR.stopGeneration();
    this.streaming.set(false);
  }

  copy(text: string): void {
    navigator.clipboard.writeText(text);
  }

  regenerate(msg: Message): void {
    const lastUser = findLast([...this.messages()], m => m.role === 'user');
    if (lastUser) {
      this.prompt = lastUser.content;
      this.messages.update(m => m.filter(x => x !== msg));
      this.send();
    }
  }

  speak(text: string): void {
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  }

  startVoice(): void {
    const recognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!recognition) {
      alert('Voice input not supported in this browser');
      return;
    }
    const r = new recognition();
    r.lang = 'en-US';
    r.start();
    r.onresult = (e: any) => {
      this.prompt = e.results[0][0].transcript;
      this.autoGrow({ target: this.promptInput().nativeElement } as any);
    };
  }

  renderMarkdown(content: string): string {
    return DOMPurify.sanitize(marked.parse(content) as string);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files) return;
    const files = Array.from(input.files).map(f => ({ file: f, name: f.name, type: f.type }));
    this.attachedFiles.update(list => [...list, ...files]);
  }

  removeFile(index: number): void {
    this.attachedFiles.update(list => list.filter((_, i) => i !== index));
  }

  useSuggestion(text: string): void {
    this.prompt = text;
    this.send();
  }

  search(): void {}

  togglePin(id: string): void {
    this.convService.togglePin(id).subscribe(() => this.loadConversations());
  }

  rename(id: string, current: string): void {
    const title = window.prompt('Rename conversation', current);
    if (title) this.convService.update(id, { title }).subscribe(() => this.loadConversations());
  }

  deleteConversation(id: string): void {
    if (!confirm('Delete this conversation?')) return;
    this.convService.delete(id).subscribe(() => {
      this.loadConversations();
      if (this.currentConversationId() === id) this.newChat();
    });
  }

  autoGrow(event: Event): void {
    const el = (event.target as HTMLTextAreaElement);
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 200) + 'px';
  }

  onScroll(): void {}

  scrollToBottom(): void {
    setTimeout(() => {
      const el = this.messagesContainer()?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    }, 50);
  }

  trackById(index: number, item: Message) {
    return item.id;
  }
}
