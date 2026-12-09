import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  login(email: string, password: string) {
    return this.http.post(`${environment.apiUrl}/user/login`, {
      email,
      password,
    });
  }
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/']);
  }
  isloggedIn(): boolean {
    const token = localStorage.getItem('token');
    return !!token; // Check if the token exists
  }
  getToken(): string | null {
    return localStorage.getItem('token');
  }
}
