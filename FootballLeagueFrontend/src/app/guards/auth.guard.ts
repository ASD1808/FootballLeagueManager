import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  console.log('👮‍♂️ PAZNICUL A FOST TREZIT! Verifică accesul pentru:', state.url);

  if (authService.isAuthenticated()) {
    console.log('✅ Paznicul zice: Ai voie să treci!');
    return true;
  } else {
    console.log('❌ Paznicul zice: STAI! Nu ai token. Te trimit la Login!');
    router.navigate(['/login']);
    return false;
  }
};
