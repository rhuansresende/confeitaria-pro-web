import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LoginModel } from '../../shared/models/login.model';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private API = "http://localhost:8091/auth"

  constructor(
    private http: HttpClient
  ) {}

  login(body: LoginModel) {
    const url = `${this.API}/login`;
    return this.http.post<any>(url, body).pipe(
      tap(response => {
        localStorage.setItem('token', response.accessToken);
      })
    );
  }

  getToken() {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  logout(): void {
    localStorage.removeItem('token');
  }

}
