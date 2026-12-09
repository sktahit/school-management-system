import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Auth } from '../services/auth';
import { Router } from '@angular/router';
import {
  ReactiveFormsModule,
  FormGroup,
  FormBuilder,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  loginForm: FormGroup;
  constructor(
    private fb: FormBuilder,
    private authService: Auth,
    private router: Router,
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }
  onLogin() {
    console.log(this.loginForm.value);
    this.authService
      .login(this.loginForm.value.email, this.loginForm.value.password)
      .subscribe(
        (response: any) => {
          if (response && response.user) {
            const token = response?.accessToken;
            console.log('Access Token:', token);
            if (token) {
              localStorage.setItem('token', token);
              localStorage.setItem('user', JSON.stringify(response.user));
              this.router.navigate(['/dashboard']);
            }
          }
          console.log('Login successful:', response);
          // Handle successful login, e.g., navigate to a different page
        },
        (error: any) => {
          console.error('Login failed:', error);
          // Handle login error, e.g., show an error message
        },
      );
  }
}
