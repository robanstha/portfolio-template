import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { profile } from '../../core/data/profile';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="navbar" [class.scrolled]="isScrolled" aria-label="Primary">
      <div class="navbar-container">
        <a href="#hero" class="logo" (click)="scrollTo('hero', $event)">
          <span class="mark">{{ profile.initials }}</span>
          <span class="logo-text">{{ profile.name }}</span>
        </a>

        <button
          class="hamburger"
          type="button"
          [class.active]="mobileMenuOpen"
          [attr.aria-expanded]="mobileMenuOpen"
          aria-controls="site-nav"
          aria-label="Toggle navigation"
          (click)="toggleMobileMenu()"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul id="site-nav" class="nav-links" [class.mobile-open]="mobileMenuOpen">
          <li><a href="#about" (click)="scrollTo('about', $event)">About</a></li>
          <li><a href="#skills" (click)="scrollTo('skills', $event)">Skills</a></li>
          <li><a href="#projects" (click)="scrollTo('projects', $event)">Projects</a></li>
          <li><a href="#experience" (click)="scrollTo('experience', $event)">Experience</a></li>
          <li><a href="#contact" (click)="scrollTo('contact', $event)">Contact</a></li>
        </ul>

        <a class="btn btn-primary nav-cta" href="mailto:{{ profile.email }}">Email</a>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: fixed;
      inset: 0 0 auto;
      z-index: 1000;
      height: var(--nav-height);
      display: flex;
      align-items: center;
      transition: background 200ms ease, border-color 200ms ease;
      border-bottom: 1px solid transparent;
    }

    .navbar.scrolled,
    .navbar:has(.mobile-open) {
      background: rgba(16, 20, 15, 0.92);
      backdrop-filter: blur(16px);
      border-bottom-color: var(--line);
    }

    .navbar-container {
      width: min(1120px, calc(100% - 2rem));
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      color: var(--text);
    }

    .mark {
      width: 2.2rem;
      height: 2.2rem;
      display: grid;
      place-items: center;
      border-radius: 0.7rem;
      background: var(--accent);
      color: var(--ink);
      font-family: var(--font-display);
      font-weight: 700;
    }

    .logo-text {
      font-weight: 700;
    }

    .nav-links {
      display: flex;
      list-style: none;
      gap: 1.5rem;
      margin-left: auto;
    }

    .nav-links a {
      color: var(--muted);
      font-weight: 600;
    }

    .nav-links a:hover {
      color: var(--text);
    }

    .nav-cta {
      min-height: 2.5rem;
      padding: 0.45rem 1rem;
    }

    .hamburger {
      display: none;
      width: 2.5rem;
      height: 2.5rem;
      border: 0;
      background: transparent;
      cursor: pointer;
    }

    .hamburger span {
      display: block;
      width: 1.2rem;
      height: 2px;
      margin: 5px auto;
      background: var(--text);
    }

    @media (max-width: 860px) {
      .hamburger {
        display: block;
        margin-left: auto;
      }

      .nav-cta {
        display: none;
      }

      .nav-links {
        display: none;
        position: absolute;
        top: var(--nav-height);
        left: 0;
        right: 0;
        margin: 0;
        padding: 1rem 1.25rem 1.4rem;
        background: rgba(16, 20, 15, 0.98);
        border-bottom: 1px solid var(--line);
        flex-direction: column;
        gap: 0.9rem;
      }

      .nav-links.mobile-open {
        display: flex;
      }
    }
  `]
})
export class NavigationComponent {
  readonly profile = profile;
  isScrolled = false;
  mobileMenuOpen = false;

  @HostListener('window:scroll')
  onWindowScroll() {
    this.isScrolled = window.scrollY > 24;
  }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  scrollTo(section: string, event?: Event) {
    event?.preventDefault();
    this.mobileMenuOpen = false;
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  }
}
