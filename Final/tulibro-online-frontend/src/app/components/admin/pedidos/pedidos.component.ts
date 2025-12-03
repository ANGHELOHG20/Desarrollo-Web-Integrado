import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderAdminComponent } from '../../shared/header-admin/header-admin.component';
import { SidebarComponent } from '../../shared/sidebar/sidebar.component';
import { Pedido } from '../../../models/pedido.model';
import { PedidoService } from '../../../services/pedido.service';

@Component({
  selector: 'app-pedidos',
  standalone: true,
  imports: [CommonModule, HeaderAdminComponent, SidebarComponent],
  templateUrl: './pedidos.component.html',
  styleUrls: ['./pedidos.component.css']
})
export class PedidosComponent implements OnInit {
  pedidos: Pedido[] = [];
  successMessage: string = '';
  errorMessage: string = '';
  loading: boolean = false;

  constructor(private pedidoService: PedidoService) {}

  ngOnInit(): void {
    this.loadPedidos();
  }

  loadPedidos(): void {
    this.loading = true;
    
    this.pedidoService.getPedidos().subscribe({
      next: (data) => {
        this.pedidos = data;
        this.loading = false;
        console.log('Pedidos cargados:', data);
      },
      error: (error) => {
        console.error('Error al cargar pedidos:', error);
        this.loading = false;
        this.errorMessage = 'Error al cargar los pedidos';
        
        setTimeout(() => {
          this.errorMessage = '';
        }, 3000);
      }
    });
  }

  avanzarPedido(id: number): void {
    this.loading = true;
    
    this.pedidoService.avanzarEstado(id).subscribe({
      next: (response) => {
        console.log('Estado del pedido avanzado:', response);
        this.loading = false;
        this.successMessage = 'Estado del pedido actualizado correctamente';
        
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
        
        this.loadPedidos();
      },
      error: (error) => {
        console.error('Error al avanzar pedido:', error);
        this.loading = false;
        this.errorMessage = 'Error al actualizar el estado del pedido';
        
        setTimeout(() => {
          this.errorMessage = '';
        }, 3000);
      }
    });
  }

  cancelarPedido(id: number): void {
    if (confirm('¿Estás seguro de cancelar este pedido?')) {
      this.loading = true;
      
      this.pedidoService.cancelarPedido(id).subscribe({
        next: (response) => {
          console.log('Pedido cancelado:', response);
          this.loading = false;
          this.successMessage = 'Pedido cancelado correctamente';
          
          setTimeout(() => {
            this.successMessage = '';
          }, 3000);
          
          this.loadPedidos();
        },
        error: (error) => {
          console.error('Error al cancelar pedido:', error);
          this.loading = false;
          this.errorMessage = 'Error al cancelar el pedido';
          
          setTimeout(() => {
            this.errorMessage = '';
          }, 3000);
        }
      });
    }
  }
}