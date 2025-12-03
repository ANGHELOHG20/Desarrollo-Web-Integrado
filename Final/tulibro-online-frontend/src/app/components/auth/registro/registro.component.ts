import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Usuario } from '../../../models/usuario.model';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent {
  usuario: Usuario = {
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    direccion: '',
    password: ''
  };

  showError: boolean = false;
  errorMessage: string = '';
  loading: boolean = false;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  onRegistro() {
    // Validación
    if (!this.usuario.nombre || !this.usuario.apellido || 
        !this.usuario.email || !this.usuario.password) {
      this.errorMessage = 'Por favor, complete todos los campos obligatorios';
      this.showError = true;
      setTimeout(() => {
        this.showError = false;
      }, 3000);
      return;
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.usuario.email)) {
      this.errorMessage = 'Por favor, ingrese un email válido';
      this.showError = true;
      setTimeout(() => {
        this.showError = false;
      }, 3000);
      return;
    }

    this.loading = true;
    this.showError = false;

    this.authService.registro(this.usuario).subscribe({
      next: (response) => {
        console.log('Registro exitoso:', response);
        this.loading = false;
        
        // Redirigir al login con mensaje de éxito
        this.router.navigate(['/login'], { 
          state: { registroExitoso: true } 
        });
      },
      error: (error) => {
        console.error('Error en registro:', error);
        this.loading = false;
        this.errorMessage = error.error?.message || 'El correo electrónico ya está en uso';
        this.showError = true;
        
        setTimeout(() => {
          this.showError = false;
        }, 5000);
      }
    });
  }
}