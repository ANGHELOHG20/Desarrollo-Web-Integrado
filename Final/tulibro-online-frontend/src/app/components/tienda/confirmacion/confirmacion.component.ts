import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { CarritoItem } from '../../../models/carrito-item.model';
import { Usuario } from '../../../models/usuario.model';
import { Direccion } from '../../../models/direccion.model';
import { CarritoService } from '../../../services/carrito.service';
import { PedidoService } from '../../../services/pedido.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-confirmacion',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent, FooterComponent],
  templateUrl: './confirmacion.component.html',
  styleUrls: ['./confirmacion.component.css']
})
export class ConfirmacionComponent implements OnInit {
  carrito: CarritoItem[] = [];
  usuario: Usuario = {
    nombre: '',
    apellido: '',
    email: '',
    password: ''
  };
  direccion: Direccion = {
    direccionCompleta: ''
  };
  loading: boolean = false;

  constructor(
    private router: Router,
    private carritoService: CarritoService,
    private pedidoService: PedidoService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadCarrito();
    this.loadUsuario();
  }

  loadCarrito(): void {
    this.carritoService.carrito$.subscribe({
      next: (data) => {
        this.carrito = data;
        
        // Redirigir si el carrito está vacío
        if (this.carrito.length === 0) {
          this.router.navigate(['/carrito']);
        }
      }
    });
  }

  loadUsuario(): void {
    const userStorage = localStorage.getItem('currentUser');
    if (userStorage) {
      const userData = JSON.parse(userStorage);
      this.usuario = userData;
      
      // Cargar dirección si existe
      if (userData.direccion) {
        this.direccion.direccionCompleta = userData.direccion;
      }
    } else {
      // Si no hay usuario autenticado, redirigir al login
      this.router.navigate(['/login']);
    }
  }

  calcularSubtotal(item: CarritoItem): number {
    return item.libro.precio * item.cantidad;
  }

  calcularTotal(): number {
    return this.carritoService.calcularTotal();
  }

  finalizarCompra(): void {
    if (this.carrito.length === 0) {
      alert('El carrito está vacío');
      return;
    }

    this.loading = true;

    // Preparar datos del pedido
    const pedidoData = {
      items: this.carrito.map(item => ({
        libroId: item.libro.id,
        cantidad: item.cantidad,
        precioUnitario: item.libro.precio
      })),
      total: this.calcularTotal(),
      direccionEntrega: this.direccion.direccionCompleta
    };

    this.pedidoService.crearPedido(pedidoData).subscribe({
      next: (response) => {
        console.log('Pedido creado exitosamente:', response);
        this.loading = false;
        
        // Vaciar carrito
        this.carritoService.vaciarCarrito();
        
        // Mostrar mensaje de éxito
        alert('¡Pedido realizado con éxito! Número de pedido: ' + response.id);
        
        // Redirigir al home
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error('Error al crear pedido:', error);
        this.loading = false;
        alert('Error al procesar el pedido. Por favor, intente nuevamente.');
      }
    });
  }
}