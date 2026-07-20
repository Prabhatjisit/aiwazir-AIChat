import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { AuthService } from './auth.service';
import { environment } from '../../environments/environment';
import { Subject, Observable } from 'rxjs';

export interface ChatStreamChunk {
  chunk: string;
  done?: boolean;
  error?: string;
}

export interface ChatPromptRequest {
  conversationId?: string;
  messageId?: string;
  model: string;
  prompt: string;
  documentIds?: string[];
  imageIds?: string[];
}

@Injectable({ providedIn: 'root' })
export class ChatSignalRService {
  private hubConnection?: signalR.HubConnection;
  private chunks$ = new Subject<ChatStreamChunk>();
  private messageId = '';

  constructor(private auth: AuthService) {}

  connect(): Observable<ChatStreamChunk> {
    if (this.hubConnection?.state === signalR.HubConnectionState.Connected) {
      return this.chunks$.asObservable();
    }

    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl(`${environment.hubUrl}?access_token=${this.auth.getToken() || ''}`)
      .withAutomaticReconnect()
      .build();

    this.hubConnection.on('ReceiveChunk', (chunk: string) => {
      this.chunks$.next({ chunk });
    });

    this.hubConnection.on('ResponseComplete', (messageId: string) => {
      this.chunks$.next({ chunk: '', done: true });
    });

    this.hubConnection.on('ResponseError', (error: string) => {
      this.chunks$.next({ chunk: '', error });
    });

    this.hubConnection.on('ResponseStopped', () => {
      this.chunks$.next({ chunk: '', done: true });
    });

    this.hubConnection.start().catch(err => {
      this.chunks$.next({ chunk: '', error: err.message });
    });

    return this.chunks$.asObservable();
  }

  sendPrompt(request: ChatPromptRequest): void {
    this.messageId = request.messageId || crypto.randomUUID();
    const payload = { ...request, messageId: this.messageId };
    this.hubConnection?.invoke('SendPrompt', payload).catch(err => {
      this.chunks$.next({ chunk: '', error: err.message });
    });
  }

  stopGeneration(): void {
    this.hubConnection?.invoke('StopGeneration').catch(() => {});
  }

  disconnect(): void {
    this.hubConnection?.stop().catch(() => {});
  }
}
