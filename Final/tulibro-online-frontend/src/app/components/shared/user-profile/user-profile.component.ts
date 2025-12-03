import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { Usuario } from '../../../models/usuario.model';
import { UsuarioService } from '../../../services/usuario.service';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NavbarComponent, FooterComponent],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css',
})
export class UserProfileComponent implements OnInit {
  userProfileForm!: FormGroup;
  currentUser!: Usuario;
  loading: boolean = false;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private usuarioService: UsuarioService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.userProfileForm = this.fb.group({
      nombre: [{ value: '', disabled: true }], // Nombre deshabilitado para edición
      apellido: [{ value: '', disabled: true }], // Apellido deshabilitado para edición
      email: [{ value: '', disabled: true }],    // Email deshabilitado para edición
      telefono: ['', [Validators.required, Validators.pattern('^[0-9]{9}$')]],
      direccion: ['', Validators.required],
    });

    this.loadUserProfile();
  }

  loadUserProfile(): void {
    this.loading = true;
    this.usuarioService.getMiPerfil().subscribe({
      next: (user: Usuario) => {
        this.currentUser = user;
        this.userProfileForm.patchValue({
          nombre: user.nombre,
          apellido: user.apellido,
          email: user.email,
          telefono: user.telefono,
          direccion: user.direccion,
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar el perfil:', error);
        this.errorMessage = 'Error al cargar el perfil. Por favor, intente de nuevo.';
        this.loading = false;
        // Opcional: Redirigir al login si no está autenticado o hay un error grave
        if (error.status === 401) {
          this.authService.logout();
          this.router.navigate(['/login']);
        }
      },
    });
  }

  updateProfile(): void {
    this.successMessage = '';
    this.errorMessage = '';
    if (this.userProfileForm.invalid) {
      this.errorMessage = 'Por favor, complete correctamente todos los campos.';
      return;
    }

    this.loading = true;
    const updatedUser: Usuario = {
      ...this.currentUser, // Mantiene el ID y otros datos inmutables
      telefono: this.userProfileForm.get('telefono')?.value,
      direccion: this.userProfileForm.get('direccion')?.value,
    };

    this.usuarioService.actualizarPerfil(updatedUser).subscribe({
      next: (responseUser: Usuario) => {
        this.currentUser = responseUser;
        this.authService.updateCurrentUser(responseUser); // Actualiza el usuario en el servicio de autenticación
        this.successMessage = 'Perfil actualizado exitosamente.';
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al actualizar el perfil:', error);
        this.errorMessage = 'Error al actualizar el perfil. Por favor, intente de nuevo.';
        this.loading = false;
      },
    });
  }

  // Helper para acceder fácilmente a los controles del formulario en la plantilla
  get formControls() {
    return this.userProfileForm.controls;
  }
}
