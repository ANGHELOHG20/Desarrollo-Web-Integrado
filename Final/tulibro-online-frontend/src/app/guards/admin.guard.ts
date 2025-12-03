import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const notificationService = inject(NotificationService);

  // Verificar si el usuario está autenticado
  if (!authService.isAuthenticated()) {
    notificationService.warning('Debes iniciar sesión para acceder a esta página');
    router.navigate(['/login'], {
      queryParams: { returnUrl
        : state.url }
    });
    return false;
    }
    // Verificar si el usuario es administrador
    if (authService.isAdmin()) {
    return true;
    }
    // Si no es administrador, mostrar mensaje y redirigir al home
    notificationService.error('No tienes permisos para acceder a esta página');
    router.navigate(['/']);
    return false;
};