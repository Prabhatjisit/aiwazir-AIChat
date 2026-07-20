import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly darkMode = signal(false);

  constructor() {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = saved ? saved === 'dark' : prefersDark;
    this.setDarkMode(isDark);
  }

  toggle(): void {
    this.setDarkMode(!this.darkMode());
  }

  setDarkMode(value: boolean): void {
    this.darkMode.set(value);
    document.body.classList.toggle('dark-theme', value);
    localStorage.setItem('theme', value ? 'dark' : 'light');
  }
}
