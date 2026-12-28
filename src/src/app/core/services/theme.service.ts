import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private themeSubject = new BehaviorSubject<Theme>(this.getPreferredTheme());
  theme$ = this.themeSubject.asObservable();
  isDark$ = this.theme$.pipe(map((theme) => theme === 'dark'));

  private getPreferredTheme(): Theme {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return 'dark';
    }
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  toggleTheme() {
    const current = this.themeSubject.value;
    const next = current === 'light' ? 'dark' : 'light';
    this.themeSubject.next(next);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', next);
    }
  }

  setTheme(theme: Theme) {
    this.themeSubject.next(theme);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme);
    }
  }
}
