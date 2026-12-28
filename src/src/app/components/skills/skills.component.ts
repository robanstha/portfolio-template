import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { skillGroups } from '../../core/data/profile';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="skills" class="section">
      <div class="container">
        <div class="section-header">
          <p class="section-kicker">Skills</p>
          <h2>Tools and technologies.</h2>
          <p>Group the skills you want people to remember. Edit the list in the profile data file.</p>
        </div>

        <div class="skills-grid">
          <article *ngFor="let group of skillGroups" class="skill-group">
            <h3>{{ group.name }}</h3>
            <div class="chip-row">
              <span *ngFor="let item of group.items" class="chip">{{ item }}</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1rem;
    }

    .skill-group {
      background: var(--bg-elevated);
      border: 1px solid var(--line);
      border-radius: var(--radius);
      padding: 1.3rem;
    }

    .skill-group h3 {
      font-size: 1.2rem;
      margin-bottom: 0.9rem;
    }

    .chip-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    @media (max-width: 760px) {
      .skills-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class SkillsComponent {
  readonly skillGroups = skillGroups;
}
