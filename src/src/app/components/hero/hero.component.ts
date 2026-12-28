import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { metrics, profile } from '../../core/data/profile';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="hero" class="hero section">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="section-kicker">{{ profile.kicker }}</p>
          <h1>{{ profile.name }}</h1>
          <p class="role">{{ profile.role }}</p>
          <p class="lede">{{ profile.headline }} {{ profile.summary }}</p>

          <div class="hero-cta">
            <button class="btn btn-primary" type="button" (click)="scrollToSection('projects')">View selected work</button>
            <a class="btn btn-secondary" href="mailto:{{ profile.email }}">Get in touch</a>
          </div>
        </div>

        <aside class="hero-panel">
          <p class="availability">{{ profile.availability }}</p>
          <dl class="metrics">
            <div *ngFor="let metric of metrics">
              <dt>{{ metric.value }}</dt>
              <dd>{{ metric.label }}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      min-height: 100vh;
      display: flex;
      align-items: center;
      padding-top: calc(var(--nav-height) + 3rem);
    }

    .hero-grid {
      display: grid;
      grid-template-columns: 1.3fr 0.9fr;
      gap: 3rem;
      align-items: end;
    }

    h1 {
      font-size: clamp(3.2rem, 8vw, 6.2rem);
      letter-spacing: -0.04em;
      margin-bottom: 0.6rem;
    }

    .role {
      color: var(--accent);
      font-size: 1.25rem;
      font-weight: 700;
      margin-bottom: 1.1rem;
    }

    .lede {
      max-width: 38rem;
      font-size: 1.18rem;
      margin-bottom: 2rem;
    }

    .hero-cta {
      display: flex;
      flex-wrap: wrap;
      gap: 0.85rem;
    }

    .hero-panel {
      background: var(--bg-elevated);
      border: 1px solid var(--line);
      border-radius: var(--radius);
      padding: 1.6rem;
      box-shadow: var(--shadow);
    }

    .availability {
      margin-bottom: 1.4rem;
      color: var(--text);
    }

    .metrics {
      display: grid;
      gap: 1.1rem;
    }

    .metrics dt {
      font-family: var(--font-display);
      font-size: 2rem;
      color: var(--accent);
    }

    .metrics dd {
      color: var(--muted);
    }

    @media (max-width: 900px) {
      .hero-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
    }
  `]
})
export class HeroComponent {
  readonly profile = profile;
  readonly metrics = metrics;

  scrollToSection(section: string) {
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  }
}
