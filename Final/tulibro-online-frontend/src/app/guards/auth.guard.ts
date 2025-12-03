import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const notificationService = inject(NotificationService);

  // Verificar si el usuario está autenticado
  if (authService.isAuthenticated()) {
    return true;
  }

  // Si no está autenticado, mostrar mensaje y redirigir al login
  notificationService.warning('Debes iniciar sesión para acceder a esta página');
  
  // Redirigir al login y guardar la URL solicitada
  router.navigate(['/login'], {
    queryParams: { returnUrl: state.url }
  });
  
  return false;
};