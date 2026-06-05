import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeamService } from '../../services/team.service';
import { PlayerService } from '../../services/player.service';

@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './teams.component.html',
  styleUrl: './teams.component.css'
})
export class TeamsComponent implements OnInit {
  teams: any[] = [];
  errorMessage = '';

  newTeamName = '';
  newTeamCity = '';
  newTeamYear: number | null = null;

  editingTeamId: number | null = null;

  selectedTeamName: string = '';
  teamPlayers: any[] = [];

  constructor(
    private teamService: TeamService,
    private playerService: PlayerService,
    private cdr: ChangeDetectorRef
  ) { }


  ngOnInit() {
    this.loadTeams();
  }

  loadTeams() {
    this.teamService.getTeams().subscribe({
      next: (data: any) => {
        console.log('📦 Răspuns brut de la backend:', data);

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
      error: (err) => {
        this.errorMessage = 'A apărut o eroare la încărcarea echipelor.';
        console.error('Eroare backend:', err);
      }
    });
  }

  saveTeam() {
    const teamData = {
      name: this.newTeamName,
      city: this.newTeamCity,
      foundedYear: this.newTeamYear
    };

    if (this.editingTeamId !== null) {
      this.teamService.updateTeam(this.editingTeamId, teamData).subscribe({
        next: () => {
          this.resetForm();
          this.loadTeams();
        },
        error: (err) => {
          this.errorMessage = 'Eroare la modificarea echipei.';
          console.error(err);
        }
      });
    } else {
      this.teamService.addTeam(teamData).subscribe({
        next: () => {
          this.resetForm();
          this.loadTeams();
        },
        error: (err) => {
          this.errorMessage = 'Eroare la adăugarea echipei.';
          console.error(err);
        }
      });
    }
  }

  editTeam(team: any) {
    this.editingTeamId = team.id;
    this.newTeamName = team.name;
    this.newTeamCity = team.city;
    this.newTeamYear = team.foundedYear;
  }

  resetForm(form?: any) {
    if (form) {
      form.resetForm();
    }
    this.newTeamName = '';
    this.newTeamCity = '';
    this.newTeamYear = null;
    this.editingTeamId = null;
    this.errorMessage = '';
  }

  deleteTeam(id: number) {
    const confirmare = confirm('Ești sigur că vrei să ștergi această echipă?');
    if (confirmare) {
      this.teamService.deleteTeam(id).subscribe({
        next: () => {
          this.loadTeams();
        },
        error: (err) => {
          this.errorMessage = 'Eroare la ștergerea echipei.';
          console.error(err);
        }
      });
    }
  }

  
  veziJucatori(team: any) {
    this.selectedTeamName = team.name || team.Name;
    const teamId = team.id || team.Id;

    
    this.playerService.getPlayers().subscribe({
      next: (data: any) => {
        let allPlayers: any[] = [];

        
        if (Array.isArray(data)) {
          allPlayers = data;
        } else if (data && Array.isArray(data.$values)) {
          allPlayers = data.$values;
        } else if (data && Array.isArray(data.values)) {
          allPlayers = data.values;
        } else if (data && Array.isArray(data.data)) {
          allPlayers = data.data;
        }

        
        this.teamPlayers = allPlayers.filter(p => p.teamId === teamId || p.TeamId === teamId);

        
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Eroare la aducerea jucătorilor:', err)
    });
  }

  inchideJucatori() {
    this.selectedTeamName = '';
    this.teamPlayers = [];
  }
}
