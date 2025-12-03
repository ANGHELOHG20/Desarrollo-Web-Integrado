import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Libro } from '../models/libro.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class LibroService {
  private apiUrl = 'http://localhost:8081/api/libros'; 
  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  // Obtener todos los libros
  getLibros(): Observable<Libro[]> {
    return this.http.get<Libro[]>(this.apiUrl);
  }

  // Obtener libro por ID
  getLibroById(id: number): Observable<Libro> {
    return this.http.get<Libro>(`${this.apiUrl}/${id}`);
  }

  // Obtener libros por categoría
  getLibrosByCategoria(categoriaId: number): Observable<Libro[]> {
    return this.http.get<Libro[]>(`${this.apiUrl}/categoria/${categoriaId}`);
  }

  // Buscar libros
  buscarLibros(termino: string): Observable<Libro[]> {
    return this.http.get<Libro[]>(`${this.apiUrl}/buscar?q=${termino}`);
  }

  // Crear libro (con imagen)
  crearLibro(libro: Libro, imagen?: File): Observable<Libro> {
    const formData = new FormData();
    
    // Agregar datos del libro
    formData.append('titulo', libro.titulo);
    formData.append('autor', libro.autor);
    formData.append('precio', libro.precio.toString());
    formData.append('stock', libro.stock.toString());
    
    if (libro.descripcion) {
      formData.append('descripcion', libro.descripcion);
    }
    
    if (libro.categoria && libro.categoria.id) {
      formData.append('categoriaId', libro.categoria.id.toString());
    }
    
    // Agregar imagen si existe
    if (imagen) {
      formData.append('imagen', imagen);
    }
    
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.authService.getToken()}`
    });
    
    return this.http.post<Libro>(`${this.apiUrl}/guardar`, formData, { headers });
  }

  // Actualizar libro (con imagen opcional)
  actualizarLibro(id: number, libro: Libro, imagen?: File): Observable<Libro> {
    const formData = new FormData();
    
    // Agregar datos del libro
    formData.append('titulo', libro.titulo);
    formData.append('autor', libro.autor);
    formData.append('precio', libro.precio.toString());
    formData.append('stock', libro.stock.toString());
    
    if (libro.descripcion) {
      formData.append('descripcion', libro.descripcion);
    }
    
    if (libro.categoria && libro.categoria.id) {
      formData.append('categoriaId', libro.categoria.id.toString());
    }
    
    // Agregar imagen si existe
    if (imagen) {
      formData.append('imagen', imagen);
    }
    
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.authService.getToken()}`
    });
    
    return this.http.put<Libro>(`${this.apiUrl}/${id}`, formData, { headers });
  }

  // Eliminar libro
  eliminarLibro(id: number): Observable<void> {
    const headers = this.authService.getAuthHeaders();
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers });
  }

  // Desactivar/Activar libro
  desactivarLibro(id: number, activo: boolean): Observable<any> {
    const headers = this.authService.getAuthHeaders();
    return this.http.put<any>(`${this.apiUrl}/${id}/estado/${activo}`, {}, { headers });
  }
}