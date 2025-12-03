import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  username: string = '';
  password: string = '';
  showError: boolean = false;
  showLogout: boolean = false;
  showRegistroExitoso: boolean = false;
  loading: boolean = false;
  returnUrl: string = '/';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private authService: AuthService,
    private notificationService: NotificationService
  ) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras?.state) {
      this.showLogout = navigation.extras.state['logout'] || false;
      this.showRegistroExitoso = navigation.extras.state['registroExitoso'] || false;
      
      if (this.showLogout) {
        this.notificationService.info('Has cerrado sesión correctamente');
      }
      
      if (this.showRegistroExitoso) {
        this.notificationService.success('¡Registro exitoso! Por favor, inicia sesión');
      }
    }
  }

  ngOnInit(): void {
    // Obtener la URL a la que el usuario intentaba acceder
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  onLogin() {
    if (!this.username || !this.password) {
      this.notificationService.warning('Por favor, complete todos los campos');
      return;
    }

    this.loading = true;

    this.authService.login(this.username, this.password).subscribe({
      next: (response) => {
        console.log('Login exitoso:', response);
        this.loading = false;
        
        this.notificationService.success('¡Bienvenido de nuevo!');
        
        setTimeout(() => {
          // Redirigir a la URL original o según el rol
          if (this.returnUrl && this.returnUrl !== '/') {
            this.router.navigateByUrl(this.returnUrl);
          } else if (this.authService.isAdmin()) {
            this.router.navigate(['/dashboard']);
          } else {
            this.router.navigate(['/']);
          }
        }, 500);
      },
      error: (error) => {
        console.error('Error en login:', error);
        this.loading = false;
        this.notificationService.error(error.message);
      }
    });
  }
}