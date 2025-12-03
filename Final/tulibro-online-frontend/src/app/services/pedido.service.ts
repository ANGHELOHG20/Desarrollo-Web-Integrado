import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pedido } from '../models/pedido.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class PedidoService {
  private apiUrl = 'http://localhost:8081/api/pedidos'; 

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  // Obtener todos los pedidos (Admin)
  getPedidos(): Observable<Pedido[]> {
    const headers = this.authService.getAuthHeaders();
    return this.http.get<Pedido[]>(this.apiUrl, { headers });
  }

  // Obtener pedidos del usuario autenticado
  getMisPedidos(): Observable<Pedido[]> {
    const headers = this.authService.getAuthHeaders();
    return this.http.get<Pedido[]>(`${this.apiUrl}/mis-pedidos`, { headers });
  }

  // Obtener pedido por ID
  getPedidoById(id: number): Observable<Pedido> {
    const headers = this.authService.getAuthHeaders();
    return this.http.get<Pedido>(`${this.apiUrl}/${id}`, { headers });
  }

  // Crear pedido
  crearPedido(pedidoData: any): Observable<Pedido> {
    const headers = this.authService.getAuthHeaders();
    return this.http.post<Pedido>(this.apiUrl, pedidoData, { headers });
  }

  // Avanzar estado del pedido
  avanzarEstado(id: number): Observable<Pedido> {
    const headers = this.authService.getAuthHeaders();
    return this.http.put<Pedido>(`${this.apiUrl}/${id}/avanzar`, {}, { headers });
  }

  // Cancelar pedido
  cancelarPedido(id: number): Observable<Pedido> {
    const headers = this.authService.getAuthHeaders();
    return this.http.put<Pedido>(`${this.apiUrl}/${id}/cancelar`, {}, { headers });
  }

  // Eliminar pedido (Admin)
  eliminarPedido(id: number): Observable<void> {
    const headers = this.authService.getAuthHeaders();
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers });
  }
}