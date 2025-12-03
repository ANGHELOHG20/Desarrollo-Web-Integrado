import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Usuario } from '../models/usuario.model'; // NUEVA IMPORTACIÓN

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8081/api/auth';
  private currentUserSubject: BehaviorSubject<Usuario | null>; // Tipo más específico
  public currentUser: Observable<Usuario | null>; // Tipo más específico

  constructor(private http: HttpClient) {
    const storedUser = localStorage.getItem('currentUser');
    this.currentUserSubject = new BehaviorSubject<Usuario | null>( // Tipo más específico
      storedUser ? JSON.parse(storedUser) : null
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): Usuario | null { // Tipo más específico
    return this.currentUserSubject.value;
  }

  // Login con JWT
  login(email: string, password: string): Observable<any> {
    const loginData = { email, password };
    
    return this.http.post<any>(`${this.apiUrl}/login`, loginData).pipe(
      tap(response => {
        if (response && response.usuario && response.token) {
          // Guardar usuario y token en localStorage
          localStorage.setItem('currentUser', JSON.stringify(response.usuario));
          localStorage.setItem('token', response.token);
          this.currentUserSubject.next(response.usuario);
        }
      })
    );
  }

  // Registro
  registro(usuario: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/registro`, usuario);
  }

  // Logout
  logout(): void {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    localStorage.removeItem('cart');
    this.currentUserSubject.next(null);
  }

  // Nuevo método para actualizar el usuario actual en el servicio
  updateCurrentUser(user: Usuario): void {
    localStorage.setItem('currentUser', JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  // Verificar si está autenticado
  isAuthenticated(): boolean {
    const token = this.getToken();
    return !!token && !!this.currentUserValue;
  }

  // Verificar si es administrador
  isAdmin(): boolean {
    const user = this.currentUserValue;
    return !!user && user.rol === 'ADMINISTRADOR';
  }

  // Obtener token JWT
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // Obtener headers con token JWT
  getAuthHeaders(): HttpHeaders {
    const token = this.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : ''
    });
  }
}