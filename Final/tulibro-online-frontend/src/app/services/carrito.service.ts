import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { CarritoItem } from '../models/carrito-item.model';
import { Libro } from '../models/libro.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  private apiUrl = 'http://localhost:8081/api/carrito'; 
  private carritoSubject = new BehaviorSubject<CarritoItem[]>([]);
  public carrito$ = this.carritoSubject.asObservable();

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {
    this.loadCarritoFromLocalStorage();
  }

  // Cargar carrito desde localStorage
  private loadCarritoFromLocalStorage(): void {
    const carritoStorage = localStorage.getItem('cart');
    if (carritoStorage) {
      this.carritoSubject.next(JSON.parse(carritoStorage));
    }
  }

  // Obtener carrito actual
  getCarrito(): CarritoItem[] {
    return this.carritoSubject.value;
  }

  // Obtener carrito del backend (si el usuario está autenticado)
  getCarritoFromBackend(): Observable<CarritoItem[]> {
    const headers = this.authService.getAuthHeaders();
    return this.http.get<CarritoItem[]>(this.apiUrl, { headers });
  }

  // Agregar item al carrito
  agregarItem(libro: Libro, cantidad: number = 1): void {
    const carrito = this.getCarrito();
    const itemExistente = carrito.find(item => item.libro.id === libro.id);

    if (itemExistente) {
      itemExistente.cantidad += cantidad;
    } else {
      carrito.push({ libro, cantidad });
    }

    this.actualizarCarrito(carrito);

    // Si está autenticado, sincronizar con backend
    if (this.authService.isAuthenticated()) {
      this.sincronizarConBackend(libro.id, cantidad).subscribe();
    }
  }

  // Sincronizar con backend
  private sincronizarConBackend(libroId: number, cantidad: number): Observable<any> {
    const headers = this.authService.getAuthHeaders();
    return this.http.post(
      `${this.apiUrl}/agregar`,
      { libroId, cantidad },
      { headers }
    );
  }

  // Actualizar cantidad de un item
  actualizarCantidad(libroId: number, cantidad: number): void {
    const carrito = this.getCarrito();
    const item = carrito.find(item => item.libro.id === libroId);

    if (item) {
      item.cantidad = cantidad;
      if (item.cantidad <= 0) {
        this.eliminarItem(libroId);
      } else {
        this.actualizarCarrito(carrito);
      }
    }
  }

  // Eliminar item del carrito
  eliminarItem(libroId: number): void {
    let carrito = this.getCarrito();
    carrito = carrito.filter(item => item.libro.id !== libroId);
    this.actualizarCarrito(carrito);

    // Si está autenticado, sincronizar con backend
    if (this.authService.isAuthenticated()) {
      const headers = this.authService.getAuthHeaders();
      this.http.delete(`${this.apiUrl}/eliminar/${libroId}`, { headers }).subscribe();
    }
  }

  // Vaciar carrito
  vaciarCarrito(): void {
    this.actualizarCarrito([]);

    // Si está autenticado, sincronizar con backend
    if (this.authService.isAuthenticated()) {
      const headers = this.authService.getAuthHeaders();
      this.http.delete(`${this.apiUrl}/vaciar`, { headers }).subscribe();
    }
  }

  // Actualizar carrito y guardar en localStorage
  private actualizarCarrito(carrito: CarritoItem[]): void {
    localStorage.setItem('cart', JSON.stringify(carrito));
    this.carritoSubject.next(carrito);
  }

  // Calcular total del carrito
  calcularTotal(): number {
    return this.getCarrito().reduce(
      (total, item) => total + (item.libro.precio * item.cantidad),
      0
    );
  }

  // Obtener cantidad total de items
  getCantidadTotal(): number {
    return this.getCarrito().reduce(
      (total, item) => total + item.cantidad,
      0
    );
  }
}