import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeamService } from '../../services/team.service';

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

  constructor(private teamService: TeamService) { }

  ngOnInit() {
    this.loadTeams();
  }

  loadTeams() {
    this.teamService.getTeams().subscribe({
      next: (data) => {
        this.teams = data;
      },
      error: (err) => {
        this.errorMessage = 'A apărut o eroare la încărcarea echipelor.';
        console.error(err);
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
}
