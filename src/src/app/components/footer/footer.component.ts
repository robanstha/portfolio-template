import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { profile } from '../../core/data/profile';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer">
      <div class="container footer-inner">
        <div>
          <p class="name">{{ profile.name }}</p>
          <p>{{ profile.role }} · {{ profile.location }}</p>
        </div>
        <div class="links">
          <a [href]="profile.github" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a [href]="profile.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:{{ profile.email }}">Email</a>
        </div>
        <p class="copy">© 2026 {{ profile.name }}</p>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      border-top: 1px solid var(--line);
      padding: 2rem 1.5rem 2.4rem;
    }

    .footer-inner {
      display: grid;
      gap: 1rem;
    }

    .name {
      color: var(--text);
      font-weight: 700;
    }

    .links {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .links a,
    .copy {
      color: var(--muted);
    }
  `]
})
export class FooterComponent {
  readonly profile = profile;

  scrollTo(section: string, event: Event) {
    event.preventDefault();
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  }
}
