import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding: 20px; text-align: center; font-family: sans-serif;">
      <h2>Profilul tău 👤</h2>
      <div style="margin-top: 20px; border: 1px solid #ddd; padding: 20px; display: inline-block;">
        <p><b>Email:</b> {{ email }}</p>
      </div>
    </div>
  `
})
export class ProfileComponent {
  email: string | null = '';
  constructor(private authService: AuthService) {
    this.email = this.authService.getUserEmail();
  }
}
