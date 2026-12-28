import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { projects } from '../../core/data/profile';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="projects" class="section">
      <div class="container">
        <div class="section-header">
          <p class="section-kicker">Projects</p>
          <h2>Selected work.</h2>
          <p>Replace these sample projects with case studies, repositories, or live demos.</p>
        </div>

        <article class="featured">
          <div>
            <p class="year">{{ featured.year }} · Featured</p>
            <h3>{{ featured.title }}</h3>
            <p>{{ featured.description }}</p>
            <div class="chip-row">
              <span *ngFor="let tech of featured.technologies" class="chip">{{ tech }}</span>
            </div>
          </div>
          <a class="btn btn-primary" [href]="featured.link" target="_blank" rel="noopener noreferrer">View repository</a>
        </article>

        <div class="projects-grid">
          <article *ngFor="let project of remaining" class="project-card">
            <p class="year">{{ project.year }}</p>
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
            <div class="chip-row">
              <span *ngFor="let tech of project.technologies" class="chip">{{ tech }}</span>
            </div>
            <a [href]="project.link" target="_blank" rel="noopener noreferrer">Open on GitHub</a>
          </article>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .featured,
    .project-card {
      background: var(--bg-elevated);
      border: 1px solid var(--line);
      border-radius: var(--radius);
    }

    .featured {
      display: flex;
      justify-content: space-between;
      gap: 1.5rem;
      align-items: end;
      padding: 1.8rem;
      margin-bottom: 1rem;
    }

    .featured h3,
    .project-card h3 {
      font-size: 1.7rem;
      margin: 0.35rem 0 0.7rem;
    }

    .year {
      color: var(--accent);
      font-size: 0.86rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    .chip-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      margin-top: 1rem;
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1rem;
    }

    .project-card {
      padding: 1.4rem;
      display: grid;
      gap: 0.35rem;
    }

    .project-card a {
      margin-top: 0.8rem;
      font-weight: 700;
    }

    @media (max-width: 800px) {
      .featured,
      .projects-grid {
        grid-template-columns: 1fr;
        display: grid;
      }
    }
  `]
})
export class ProjectsComponent {
  readonly projects = projects;
  readonly featured = projects.find((project) => project.featured) ?? projects[0];
  readonly remaining = projects.filter((project) => project.id !== this.featured.id);
}
