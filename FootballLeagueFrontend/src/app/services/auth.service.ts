import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://localhost:7023/api/Auth';

  constructor(private http: HttpClient) { }

  register(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, data);
  }

  login(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, data);
  }

  saveToken(token: string) {
    localStorage.setItem('jwt_token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('jwt_token');
  }

  getUserEmail(): string | null {
    
    return localStorage.getItem('user_email');
  }
 
  isAuthenticated(): boolean {
    const token = this.getToken();
    
    if (!token || token === 'null' || token === 'undefined' || token === '') {
      return false;
    }
    return true;
  }

  logout() {
    localStorage.removeItem('jwt_token');
  }
}
