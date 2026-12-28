import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { fadeInUp } from '../../shared/animations';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="about-section">
      <div class="container">
        <div class="section-header" [@fadeInUp]>
          <h2>About</h2>
          <p>A full stack engineer who cares about product quality, performance, and the details people feel.</p>
        </div>

        <div class="about-grid" [@fadeInUp]>
          <p>
            I design and build web applications end to end: Angular and TypeScript on the frontend,
            Node.js services behind them, and Docker-based delivery so the same app can run locally,
            in CI, or on GitHub Pages.
          </p>
          <p>
            This template is meant to be customized. Update the copy, project list, and contact links,
            then push to <code>main</code> to publish the site.
          </p>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about-section {
      padding: 6rem 2rem;
      background: #0A0E27;
    }

    .container {
      max-width: 1280px;
      margin: 0 auto;
    }

    .section-header {
      text-align: center;
      margin-bottom: 2.5rem;
    }

    .section-header h2 {
      font-size: 2.5rem;
      color: #E8EAED;
      margin-bottom: 0.75rem;
    }

    .section-header p,
    .about-grid p {
      color: #9CA3AF;
      line-height: 1.8;
      font-size: 1.05rem;
    }

    .about-grid {
      display: grid;
      gap: 1.25rem;
      max-width: 760px;
      margin: 0 auto;
    }

    code {
      color: #00D9FF;
      font-family: 'JetBrains Mono', monospace;
    }
  `],
  animations: [fadeInUp]
})
export class AboutComponent {}
