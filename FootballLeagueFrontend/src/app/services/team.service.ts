import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class TeamService {
  private apiUrl = 'https://localhost:7023/api/Teams';

  constructor(private http: HttpClient, private authService: AuthService) { }

  getTeams(): Observable<any> {
    const token = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get(this.apiUrl, { headers });
  }

  //ADĂUGARE
  addTeam(teamData: any): Observable<any> {
    const token = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    
    return this.http.post(this.apiUrl, teamData, { headers });
  }

  //ȘTERGERE
  deleteTeam(id: number): Observable<any> {
    const token = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    
    return this.http.delete(`${this.apiUrl}/${id}`, { headers });
  }

  // (PUT)
  updateTeam(id: number, teamData: any): Observable<any> {
    const token = this.authService.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    
    return this.http.put(`${this.apiUrl}/${id}`, teamData, { headers });
  }


}
