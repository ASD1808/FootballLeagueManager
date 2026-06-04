import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerData = {
    email: '',
    password: ''
  };
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) { }

  onSubmit() {
    this.authService.register(this.registerData).subscribe({
      next: (response: any) => {
        alert('Cont creat cu succes! Acum te poți loga.');
        this.router.navigate(['/login']); 
      },
      error: (err: any) => {
        this.errorMessage = 'A apărut o eroare la crearea contului. Verifică formatul parolei/emailului.';
        console.error(err);
      }
    });
  }
}
