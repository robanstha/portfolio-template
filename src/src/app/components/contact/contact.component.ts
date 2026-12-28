import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { profile } from '../../core/data/profile';

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  readonly profile = profile;
  submitted = false;
  contactForm: ContactForm = {
    name: '',
    email: '',
    message: ''
  };

  onSubmit(): void {
    const subject = encodeURIComponent(`Portfolio note from ${this.contactForm.name}`);
    const body = encodeURIComponent(
      `${this.contactForm.message}\n\nFrom: ${this.contactForm.name} <${this.contactForm.email}>`
    );
    window.location.href = `mailto:${this.profile.email}?subject=${subject}&body=${body}`;
    this.submitted = true;
  }
}
