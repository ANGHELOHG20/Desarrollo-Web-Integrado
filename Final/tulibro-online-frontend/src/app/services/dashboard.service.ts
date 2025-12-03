import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Estadisticas } from '../models/estadisticas.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = 'http://localhost:8081/api/dashboard'; 

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  // Obtener estadísticas del dashboard
  getEstadisticas(): Observable<Estadisticas> {
    const headers = this.authService.getAuthHeaders();
    return this.http.get<Estadisticas>(`${this.apiUrl}/estadisticas`, { headers });
  }

  // Obtener datos para gráficas (opcional)
  getVentasPorMes(): Observable<any> {
    const headers = this.authService.getAuthHeaders();
    return this.http.get<any>(`${this.apiUrl}/ventas-mes`, { headers });
  }

  // Obtener productos más vendidos (opcional)
  getProductosMasVendidos(): Observable<any> {
    const headers = this.authService.getAuthHeaders();
    return this.http.get<any>(`${this.apiUrl}/productos-vendidos`, { headers });
  }
}