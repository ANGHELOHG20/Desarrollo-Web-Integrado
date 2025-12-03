import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Categoria } from '../models/categoria.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {
  private apiUrl = 'http://localhost:8081/api/categorias'; 

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  // Obtener todas las categorías
  getCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(this.apiUrl);
  }

  // Obtener categoría por ID
  getCategoriaById(id: number): Observable<Categoria> {
    return this.http.get<Categoria>(`${this.apiUrl}/${id}`);
  }

  // Crear categoría
  crearCategoria(categoria: Categoria): Observable<Categoria> {
    const headers = this.authService.getAuthHeaders();
    return this.http.post<Categoria>(this.apiUrl, categoria, { headers });
  }

  // Actualizar categoría
  actualizarCategoria(id: number, categoria: Categoria): Observable<Categoria> {
    const headers = this.authService.getAuthHeaders();
    return this.http.put<Categoria>(`${this.apiUrl}/${id}`, categoria, { headers });
  }

  // Eliminar categoría
  eliminarCategoria(id: number): Observable<void> {
    const headers = this.authService.getAuthHeaders();
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers });
  }
}