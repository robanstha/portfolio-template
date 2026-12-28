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
          <p>A full stack engineer focused on product quality, performance, and interfaces people enjoy using.</p>
        </div>

        <div class="about-grid">
          <div class="about-copy" [@fadeInUp]>
            <p>
              I design and build web applications end to end: thoughtful interfaces on the frontend,
              reliable services behind them, and a delivery path that works from local development
              through production.
            </p>
            <p>
              I like work that sits between product and engineering: turning a rough idea into a
              clear interface, then shipping it with tests, monitoring, and a path for the next change.
            </p>
            <ul class="about-highlights">
              <li>Angular, TypeScript, and modern frontend architecture</li>
              <li>APIs, data, and cloud-ready services</li>
              <li>Design systems, accessibility, and polished interaction</li>
            </ul>
          </div>

          <div class="about-cards">
            <article class="about-card" [@fadeInUp]>
              <span class="about-kicker">01</span>
              <h3>Product thinking</h3>
              <p>Start with the user problem, then choose the simplest design that solves it well.</p>
            </article>
            <article class="about-card" [@fadeInUp]>
              <span class="about-kicker">02</span>
              <h3>Maintainable code</h3>
              <p>Write software other people can read, test, and change without guesswork.</p>
            </article>
            <article class="about-card" [@fadeInUp]>
              <span class="about-kicker">03</span>
              <h3>Care in the details</h3>
              <p>Performance, accessibility, and motion are part of the work from the first commit.</p>
            </article>
          </div>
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
      margin-bottom: 3rem;
    }

    .section-header h2 {
      font-size: 2.5rem;
      margin-bottom: 0.75rem;
      background: linear-gradient(135deg, #00D9FF 0%, #7C3AED 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .section-header p,
    .about-copy p,
    .about-card p {
      color: #9CA3AF;
      line-height: 1.8;
      font-size: 1.05rem;
    }

    .about-grid {
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      gap: 2.5rem;
      align-items: start;
    }

    .about-copy {
      display: grid;
      gap: 1.25rem;
    }

    .about-highlights {
      list-style: none;
      display: grid;
      gap: 0.75rem;
      margin-top: 0.5rem;
    }

    .about-highlights li {
      color: #E8EAED;
      padding-left: 1.25rem;
      position: relative;
    }

    .about-highlights li::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0.55rem;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: linear-gradient(135deg, #00D9FF 0%, #7C3AED 100%);
      box-shadow: 0 0 12px rgba(0, 217, 255, 0.45);
    }

    .about-cards {
      display: grid;
      gap: 1rem;
    }

    .about-card {
      background: rgba(26, 31, 58, 0.8);
      border: 1px solid rgba(58, 65, 88, 0.5);
      border-radius: 12px;
      padding: 1.35rem 1.5rem;
      transition: transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease;
    }

    .about-card:hover {
      transform: translateY(-4px);
      border-color: rgba(0, 217, 255, 0.45);
      box-shadow: 0 0 24px rgba(0, 217, 255, 0.18);
    }

    .about-kicker {
      display: inline-block;
      color: #00D9FF;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.8rem;
      margin-bottom: 0.4rem;
    }

    .about-card h3 {
      color: #E8EAED;
      font-size: 1.15rem;
      margin-bottom: 0.4rem;
    }

    @media (max-width: 900px) {
      .about-grid {
        grid-template-columns: 1fr;
      }
    }
  `],
  animations: [fadeInUp]
})
export class AboutComponent {}
