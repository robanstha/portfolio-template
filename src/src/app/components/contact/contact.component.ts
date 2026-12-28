import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { fadeInUp } from '../../shared/animations';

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
  styleUrls: ['./contact.component.scss'],
  animations: [fadeInUp]
})
export class ContactComponent {
  submitted = false;
  contactForm: ContactForm = {
    name: '',
    email: '',
    message: ''
  };

  onSubmit(): void {
    const { name, email, message } = this.contactForm;
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`);
    window.location.href = `mailto:hello@example.com?subject=${subject}&body=${body}`;
    this.submitted = true;
  }
}
