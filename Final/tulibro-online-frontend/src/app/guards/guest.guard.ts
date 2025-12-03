import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const guestGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Si el usuario NO está autenticado, puede acceder (login, registro)
  if (!authService.isAuthenticated()) {
    return true;
  }

  // Si ya está autenticado, redirigir según su rol
  if (authService.isAdmin()) {
    router.navigate(['/dashboard']);
  } else {
    router.navigate(['/']);
  }
  
  return false;
};