import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { TeamService } from '../../services/team.service';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding: 20px; font-family: sans-serif; max-width: 600px; margin: auto;">
      <h2 style="text-align: center;">Profilul tău 👤</h2>
      
      <div style="margin-top: 20px; border: 1px solid #ddd; padding: 20px; border-radius: 8px; background-color: #f9f9f9;">
        <p style="font-size: 16px;"><b>Email conectat:</b> <span style="color: #007bff;">{{ email }}</span></p>
        <p style="font-size: 16px;">
          <b>Nivel Acces:</b> 
          <span *ngIf="isAdmin" style="background: #dc3545; color: white; padding: 3px 8px; border-radius: 4px; font-size: 14px;">Administrator</span>
          <span *ngIf="!isAdmin" style="background: #28a745; color: white; padding: 3px 8px; border-radius: 4px; font-size: 14px;">Utilizator Standard</span>
        </p>
      </div>

      <div style="margin-top: 20px; border: 2px solid #ffd700; padding: 20px; border-radius: 8px; background-color: #fffacd;">
        <h3 style="margin-top: 0; color: #b8860b;">⭐ Echipa Ta Preferată</h3>
        <p style="font-size: 18px; font-weight: bold; color: #333;">
          {{ favoriteTeamName }}
        </p>
        
        <div style="margin-top: 15px;">
          <label for="favTeam" style="font-size: 14px; display: block; margin-bottom: 8px;">Alege echipa din listă:</label>
          <select id="favTeam" #teamSelect (change)="saveFavoriteTeam(teamSelect.value)" style="padding: 8px; border-radius: 4px; width: 100%; max-width: 300px; border: 1px solid #ccc; background-color: white;">
            <option value="">-- Deschide lista --</option>
            <option *ngFor="let team of teams" [value]="team.name || team.Name">
              {{ team.name || team.Name }}
            </option>
          </select>
        </div>
      </div>
    </div>
  `
})
export class ProfileComponent implements OnInit {
  email: string | null = '';
  isAdmin: boolean = false;
  teams: any[] = [];
  favoriteTeamName: string = 'Nicio echipă selectată';

  constructor(
    private authService: AuthService,
    private teamService: TeamService,
    private cdr: ChangeDetectorRef
  ) {
    this.email = this.authService.getUserEmail();
    this.isAdmin = this.email === 'admin@liga.com';
  }

  ngOnInit() {
    
    const savedTeam = localStorage.getItem('favoriteTeamName');
    if (savedTeam) {
      this.favoriteTeamName = savedTeam;
    }

   
    this.teamService.getTeams().subscribe({
      next: (data: any) => {
        
        if (Array.isArray(data)) {
          this.teams = data;
        }
        else if (data && Array.isArray(data.$values)) {
          this.teams = data.$values;
        }
        else if (data && Array.isArray(data.values)) {
          this.teams = data.values;
        }
        else if (data && Array.isArray(data.data)) {
          this.teams = data.data;
        }
        else if (data && typeof data === 'object') {
          const cheieLista = Object.keys(data).find(key => Array.isArray(data[key]));
          if (cheieLista) {
            this.teams = data[cheieLista];
          } else {
            this.teams = [];
          }
        } else {
          this.teams = [];
        }

        
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Eroare la aducerea echipelor pe profil', err)
    });
  }

  
  saveFavoriteTeam(teamName: string) {
    if (teamName) {
      this.favoriteTeamName = teamName;
      localStorage.setItem('favoriteTeamName', teamName);
    }
  }
}
