import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authService = inject(AuthService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = '';

      if (error.error instanceof ErrorEvent) {
        // Error del lado del cliente
        errorMessage = `Error del cliente: ${error.error.message}`;
        console.error('Error del cliente:', error.error.message);
      } else {
        // Error del lado del servidor
        errorMessage = `Error del servidor: ${error.status} - ${error.message}`;
        console.error(`Error del servidor: Código ${error.status}, Mensaje: ${error.message}`);

        // Manejar errores específicos
        switch (error.status) {
          case 0:
            // Error de conexión
            console.error('No se pudo conectar con el servidor. Verifica tu conexión a internet.');
            errorMessage = 'No se pudo conectar con el servidor. Verifica tu conexión a internet.';
            break;

          case 400:
            // Bad Request
            errorMessage = error.error?.message || 'Solicitud incorrecta';
            console.error('Bad Request:', errorMessage);
            break;

          case 401:
            // No autorizado - Token inválido o expirado
            console.error('No autorizado. Sesión expirada.');
            errorMessage = 'Tu sesión ha expirado. Por favor, inicia sesión nuevamente.';
            
            // Cerrar sesión y redirigir al login
            authService.logout();
            router.navigate(['/login'], {
              state: { sessionExpired: true }
            });
            break;

          case 403:
            // Prohibido - No tiene permisos
            console.error('Acceso prohibido. No tienes permisos suficientes.');
            errorMessage = 'No tienes permisos para realizar esta acción.';
            break;

          case 404:
            // No encontrado
            errorMessage = error.error?.message || 'Recurso no encontrado';
            console.error('Not Found:', errorMessage);
            break;

          case 409:
            // Conflicto - Email duplicado, etc.
            errorMessage = error.error?.message || 'Ya existe un registro con estos datos';
            console.error('Conflicto:', errorMessage);
            break;

          case 422:
            // Unprocessable Entity - Validación fallida
            errorMessage = error.error?.message || 'Datos de validación incorrectos';
            console.error('Validación fallida:', errorMessage);
            break;

          case 500:
            // Error interno del servidor
            console.error('Error interno del servidor');
            errorMessage = 'Error interno del servidor. Por favor, intenta más tarde.';
            break;

          case 502:
            // Bad Gateway
            console.error('El servidor no está disponible');
            errorMessage = 'El servidor no está disponible. Por favor, intenta más tarde.';
            break;

          case 503:
            // Service Unavailable
            console.error('Servicio no disponible temporalmente');
            errorMessage = 'El servicio no está disponible temporalmente. Por favor, intenta más tarde.';
            break;

          default:
            errorMessage = error.error?.message || `Error desconocido: ${error.status}`;
            console.error('Error desconocido:', errorMessage);
        }
      }

      // Retornar el error para que los componentes puedan manejarlo
      return throwError(() => ({
        status: error.status,
        message: errorMessage,
        originalError: error
      }));
    })
  );
};