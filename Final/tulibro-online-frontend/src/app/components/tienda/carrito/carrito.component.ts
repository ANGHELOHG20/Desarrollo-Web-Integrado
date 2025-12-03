import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { CarritoItem } from '../../../models/carrito-item.model';
import { CarritoService } from '../../../services/carrito.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent, FooterComponent],
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.css']
})
export class CarritoComponent implements OnInit {
  carrito: CarritoItem[] = [];
  isAuthenticated: boolean = false;

  constructor(
    private carritoService: CarritoService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadCarrito();
    this.checkAuthentication();
  }

  loadCarrito(): void {
    // Suscribirse al observable del carrito
    this.carritoService.carrito$.subscribe({
      next: (data) => {
        this.carrito = data;
        console.log('Carrito cargado:', data);
      }
    });
  }

  checkAuthentication(): void {
    this.isAuthenticated = this.authService.isAuthenticated();
  }

  calcularSubtotal(item: CarritoItem): number {
    return item.libro.precio * item.cantidad;
  }

  calcularTotal(): number {
    return this.carritoService.calcularTotal();
  }

  eliminarDelCarrito(libroId: number): void {
    if (confirm('¿Deseas eliminar este producto del carrito?')) {
      this.carritoService.eliminarItem(libroId);
      console.log('Producto eliminado del carrito');
    }
  }
}