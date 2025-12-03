import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Notification {
  id: number;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notificationsSubject = new BehaviorSubject<Notification[]>([]);
  public notifications$: Observable<Notification[]> = this.notificationsSubject.asObservable();
  
  private notificationId = 0;

  constructor() {}

  // Mostrar notificación de éxito
  success(message: string, duration: number = 3000): void {
    this.addNotification('success', message, duration);
  }

  // Mostrar notificación de error
  error(message: string, duration: number = 5000): void {
    this.addNotification('error', message, duration);
  }

  // Mostrar notificación de advertencia
  warning(message: string, duration: number = 4000): void {
    this.addNotification('warning', message, duration);
  }

  // Mostrar notificación de información
  info(message: string, duration: number = 3000): void {
    this.addNotification('info', message, duration);
  }

  // Agregar notificación
  private addNotification(type: 'success' | 'error' | 'warning' | 'info', message: string, duration: number): void {
    const notification: Notification = {
      id: ++this.notificationId,
      type,
      message,
      duration
    };

    const currentNotifications = this.notificationsSubject.value;
    this.notificationsSubject.next([...currentNotifications, notification]);

    // Auto-remover después del tiempo especificado
    if (duration > 0) {
      setTimeout(() => {
        this.removeNotification(notification.id);
      }, duration);
    }
  }

  // Remover notificación manualmente
  removeNotification(id: number): void {
    const currentNotifications = this.notificationsSubject.value;
    const filteredNotifications = currentNotifications.filter(n => n.id !== id);
    this.notificationsSubject.next(filteredNotifications);
  }

  // Limpiar todas las notificaciones
  clearAll(): void {
    this.notificationsSubject.next([]);
  }
}