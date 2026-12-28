import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { principles } from '../../core/data/profile';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="section about-section">
      <div class="container">
        <div class="section-header">
          <p class="section-kicker">About</p>
          <h2>A short introduction, written in your own voice.</h2>
        </div>

        <div class="about-grid">
          <div class="about-copy">
            <p>
              Use this section to explain what you do, the problems you like to solve, and the kind of teams
              you work best with. Two or three short paragraphs are enough.
            </p>
            <p>
              Mention the stack only where it supports the story. Readers remember outcomes, judgment, and
              collaboration more than a list of tools.
            </p>
            <p>
              Replace the sample principles on the right with the habits that actually describe your work.
            </p>
          </div>

          <div class="principles">
            <article *ngFor="let principle of principles">
              <h3>{{ principle.title }}</h3>
              <p>{{ principle.body }}</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about-section {
      background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.015));
    }

    .about-grid {
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 2rem;
    }

    .about-copy {
      display: grid;
      gap: 1.1rem;
    }

    .about-copy p {
      font-size: 1.08rem;
    }

    .principles {
      display: grid;
      gap: 1rem;
    }

    .principles article {
      background: var(--bg-elevated);
      border: 1px solid var(--line);
      border-radius: var(--radius);
      padding: 1.2rem 1.3rem;
    }

    .principles h3 {
      font-size: 1.25rem;
      margin-bottom: 0.45rem;
    }

    @media (max-width: 860px) {
      .about-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AboutComponent {
  readonly principles = principles;
}
