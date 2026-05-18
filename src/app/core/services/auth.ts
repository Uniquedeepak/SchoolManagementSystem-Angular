import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  private api = 'https://localhost:7274/api/auth';

  constructor(private http: HttpClient) {}

  // login API
  login(data: any) {
    return this.http.post<any>(`${this.api}/login`, data);
  }

  // save full login response (BEST PRACTICE)
  saveLogin(data: any) {
    localStorage.setItem('token', data.token);

    localStorage.setItem('user', JSON.stringify({
      username: data.username,
      fullName: data.fullName,
      roles: data.roles
    }));
  }

  getToken() {
    return localStorage.getItem('token');
  }

  getUser(): any {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}