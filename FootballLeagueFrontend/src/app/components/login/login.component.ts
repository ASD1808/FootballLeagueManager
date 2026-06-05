import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginData = {
    email: '',
    password: ''
  };
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) { }

  onSubmit() {
    this.authService.login(this.loginData).subscribe({
      next: (response: any) => {
        this.authService.saveToken(response.token);
        alert('Logare reușită! Token-ul a fost salvat.');

        localStorage.setItem('email', this.loginData.email);

        
        this.router.navigate(['/teams']);
      },
      error: (err: any) => {
        this.errorMessage = 'Email sau parolă incorectă!';
        console.error(err);
      }
    });
  }
}
