import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  ReactiveFormsModule,
  FormGroup,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.scss',
})
export class ContactForm {
  contactForm: FormGroup;
  constructor(
    private apiService: Api,
    private fb: FormBuilder,
  ) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.email, Validators.required]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      subject: ['', [Validators.required]],
      message: ['', [Validators.required]],
    });
  }

  onSubmit() {
    console.log('Form submitted:', this.contactForm.value);
    this.apiService.submitForm(this.contactForm.value).subscribe({
      next: (response: any) => {
        if (response && response.message) {
          console.log('Form submission successful:', response);
          alert(response.message || 'Form submitted successfully!');
          this.contactForm.reset();
        }
      },
      error(error: any) {
        console.error('Form submission error:', error);
        alert(
          error.error.message || 'An error occurred while submitting the form.',
        );
      },
    });
  }
}
