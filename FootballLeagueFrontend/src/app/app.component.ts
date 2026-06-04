import { Component } from '@angular/core';
import { RouterOutlet, RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  
  imports: [RouterOutlet, RouterModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'FootballLeagueFrontend';

  
  constructor(public authService: AuthService, private router: Router) { }

  onLogout() {
    this.authService.logout(); 
    this.router.navigate(['/login']); 
  }
}
