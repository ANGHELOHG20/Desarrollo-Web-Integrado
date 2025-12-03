import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../models/usuario.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private apiUrl = 'http://localhost:8081/api/usuario';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  // Obtener todos los usuarios (Admin)
  getUsuarios(): Observable<Usuario[]> {
    const headers = this.authService.getAuthHeaders();
    return this.http.get<Usuario[]>(`${this.apiUrl}s`, { headers }); // Mantener /usuarios para esta ruta si es solo para administradores de todos los usuarios
  }

  // Obtener usuario por ID
  getUsuarioById(id: number): Observable<Usuario> {
    const headers = this.authService.getAuthHeaders();
    return this.http.get<Usuario>(`${this.apiUrl}s/${id}`, { headers }); // Mantener /usuarios para esta ruta
  }

  // Obtener perfil del usuario autenticado
  getMiPerfil(): Observable<Usuario> {
    const headers = this.authService.getAuthHeaders();
    return this.http.get<Usuario>(`${this.apiUrl}/perfil`, { headers });
  }

  // Actualizar perfil
  actualizarPerfil(usuario: Usuario): Observable<Usuario> {
    const headers = this.authService.getAuthHeaders();
    return this.http.put<Usuario>(`${this.apiUrl}/perfil/actualizar`, usuario, { headers });
  }

  // Actualizar usuario (Admin)
  actualizarUsuario(id: number, usuario: Usuario): Observable<Usuario> {
    const headers = this.authService.getAuthHeaders();
    return this.http.put<Usuario>(`${this.apiUrl}/${id}`, usuario, { headers });
  }

  // Eliminar usuario (Admin)
  eliminarUsuario(id: number): Observable<void> {
    const headers = this.authService.getAuthHeaders();
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers });
  }

  // Cambiar contraseña
  cambiarPassword(passwordData: any): Observable<any> {
    const headers = this.authService.getAuthHeaders();
    return this.http.put(`${this.apiUrl}/cambiar-password`, passwordData, { headers });
  }
}