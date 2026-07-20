import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface Conversation {
  id: string;
  title: string;
  model: string;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  model: string;
  createdAt: string;
}

export interface ConversationDetail {
  id: string;
  title: string;
  model: string;
  messages: Message[];
}

export interface ConversationListItem {
  id: string;
  title: string;
  model: string;
  messageCount: number;
  isPinned: boolean;
  updatedAt: string;
}

@Injectable({ providedIn: 'root' })
export class ConversationService {
  private url = `${environment.apiUrl}/conversations`;

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<ConversationListItem[]>(this.url);
  }

  getById(id: string) {
    return this.http.get<ConversationDetail>(`${this.url}/${id}`);
  }

  create(payload: { title: string; model: string }) {
    return this.http.post<Conversation>(this.url, payload);
  }

  update(id: string, payload: { title?: string; model?: string }) {
    return this.http.put(`${this.url}/${id}`, payload);
  }

  delete(id: string) {
    return this.http.delete(`${this.url}/${id}`);
  }

  togglePin(id: string) {
    return this.http.post(`${this.url}/${id}/pin`, {});
  }
}
