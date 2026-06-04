import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class PlayerService {
  
  private apiUrl = 'https://localhost:7023/api/Players';

  constructor(private http: HttpClient, private authService: AuthService) { }

  private getHeaders() {
    const token = this.authService.getToken();
    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }

  getPlayers(): Observable<any> {
    return this.http.get(this.apiUrl, { headers: this.getHeaders() });
  }

  addPlayer(playerData: any): Observable<any> {
    return this.http.post(this.apiUrl, playerData, { headers: this.getHeaders() });
  }

  updatePlayer(id: number, playerData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, playerData, { headers: this.getHeaders() });
  }

  deletePlayer(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }
}
