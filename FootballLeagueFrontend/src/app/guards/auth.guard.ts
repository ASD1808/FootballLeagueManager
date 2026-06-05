import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  console.log('Verifing access', state.url);

  if (authService.isAuthenticated()) {
    console.log('Pass');
    return true;
  } else {
    console.log('Acces Denied');
    router.navigate(['/login']);
    return false;
  }
};
