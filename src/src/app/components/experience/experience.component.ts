import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { certificates, education, experiences, testimonials } from '../../core/data/profile';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="experience" class="section">
      <div class="container">
        <div class="section-header">
          <p class="section-kicker">Experience</p>
          <h2>Experience, education, and references.</h2>
        </div>

        <div class="timeline">
          <article *ngFor="let exp of experiences" class="timeline-item">
            <div class="meta">
              <p class="period">{{ exp.period }}</p>
              <p>{{ exp.location }}</p>
            </div>
            <div class="detail">
              <p class="company">{{ exp.company }}</p>
              <h3>{{ exp.title }}</h3>
              <p>{{ exp.description }}</p>
              <div class="chip-row">
                <span *ngFor="let tech of exp.technologies" class="chip">{{ tech }}</span>
              </div>
            </div>
          </article>
        </div>

        <div class="credentials">
          <article>
            <p class="section-kicker">Education</p>
            <h3>{{ education.degree }}</h3>
            <p>{{ education.school }} · {{ education.period }}</p>
            <p>{{ education.notes }}</p>
          </article>
          <article>
            <p class="section-kicker">Certificates</p>
            <ul>
              <li *ngFor="let certificate of certificates">{{ certificate }}</li>
            </ul>
          </article>
        </div>

        <div class="quotes">
          <blockquote *ngFor="let item of testimonials">
            <p>“{{ item.quote }}”</p>
            <footer>
              <strong>{{ item.name }}</strong>
              <span>{{ item.role }}</span>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .timeline {
      display: grid;
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .timeline-item,
    .credentials article,
    blockquote {
      background: var(--bg-elevated);
      border: 1px solid var(--line);
      border-radius: var(--radius);
    }

    .timeline-item {
      display: grid;
      grid-template-columns: 220px 1fr;
      gap: 1.25rem;
      padding: 1.4rem;
    }

    .period,
    .company {
      color: var(--accent);
      font-weight: 700;
    }

    .detail h3 {
      font-size: 1.45rem;
      margin: 0.2rem 0 0.7rem;
    }

    .chip-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      margin-top: 1rem;
    }

    .credentials,
    .quotes {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1rem;
    }

    .credentials {
      margin-bottom: 1rem;
    }

    .credentials article,
    blockquote {
      padding: 1.4rem;
    }

    .credentials h3 {
      font-size: 1.35rem;
      margin-bottom: 0.4rem;
    }

    .credentials ul {
      padding-left: 1.1rem;
      color: var(--muted);
    }

    blockquote p {
      color: var(--text);
      margin-bottom: 1rem;
    }

    blockquote footer {
      display: grid;
      gap: 0.15rem;
    }

    blockquote span {
      color: var(--muted);
      font-size: 0.92rem;
    }

    @media (max-width: 800px) {
      .timeline-item,
      .credentials,
      .quotes {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ExperienceComponent {
  readonly experiences = experiences;
  readonly education = education;
  readonly certificates = certificates;
  readonly testimonials = testimonials;
}
