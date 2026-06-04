import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PlayerService } from '../../services/player.service';
import { TeamService } from '../../services/team.service'; // Avem nevoie și de echipe!

@Component({
  selector: 'app-players',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './players.component.html',
  styleUrl: './players.component.css' // sau fără extensie dacă s-a generat altfel
})
export class PlayersComponent implements OnInit {
  players: any[] = [];
  teams: any[] = [];
  errorMessage = '';

  // Câmpurile pentru formularul de jucător
  newPlayerName = '';
  newPlayerPosition = '';
  newPlayerShirtNumber: number | null = null;
  newPlayerTeamId: number | null = null; // ID-ul echipei selectate

  editingPlayerId: number | null = null;

  constructor(
    private playerService: PlayerService,
    private teamService: TeamService
  ) { }

  ngOnInit() {
    this.loadPlayers();
    this.loadTeams(); // Încărcăm echipele pentru Dropdown
  }

  loadPlayers() {
    this.playerService.getPlayers().subscribe({
      next: (data) => this.players = data,
      error: (err) => console.error(err)
    });
  }

  loadTeams() {
    this.teamService.getTeams().subscribe({
      next: (data) => this.teams = data,
      error: (err) => console.error(err)
    });
  }

  savePlayer() {
    if (!this.newPlayerName || !this.newPlayerPosition || !this.newPlayerShirtNumber || !this.newPlayerTeamId) {
      this.errorMessage = 'Completează toate câmpurile, inclusiv echipa!';
      return;
    }

    const playerData = {
      name: this.newPlayerName,
      position: this.newPlayerPosition,
      shirtNumber: this.newPlayerShirtNumber,
      teamId: this.newPlayerTeamId
    };

    if (this.editingPlayerId !== null) {
      this.playerService.updatePlayer(this.editingPlayerId, playerData).subscribe({
        next: () => { this.resetForm(); this.loadPlayers(); },
        error: (err) => { this.errorMessage = 'Eroare la modificare.'; console.error(err); }
      });
    } else {
      this.playerService.addPlayer(playerData).subscribe({
        next: () => { this.resetForm(); this.loadPlayers(); },
        error: (err) => { this.errorMessage = 'Eroare la adăugare.'; console.error(err); }
      });
    }
  }

  editPlayer(player: any) {
    this.editingPlayerId = player.id;
    this.newPlayerName = player.name;
    this.newPlayerPosition = player.position;
    this.newPlayerShirtNumber = player.shirtNumber;
    this.newPlayerTeamId = player.teamId;
  }

  resetForm() {
    this.newPlayerName = '';
    this.newPlayerPosition = '';
    this.newPlayerShirtNumber = null;
    this.newPlayerTeamId = null;
    this.editingPlayerId = null;
    this.errorMessage = '';
  }

  deletePlayer(id: number) {
    const confirmare = confirm('Ștergi acest jucător?');
    if (confirmare) {
      this.playerService.deletePlayer(id).subscribe({
        next: () => this.loadPlayers(),
        error: (err) => console.error(err)
      });
    }
  }

  
  getTeamName(teamId: number): string {
    const team = this.teams.find(t => t.id === teamId);
    return team ? team.name : 'Echipă necunoscută';
  }
}
