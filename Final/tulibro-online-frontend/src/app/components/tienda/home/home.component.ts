import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { Libro } from '../../../models/libro.model';
import { LibroService } from '../../../services/libro.service';
import { CarritoService } from '../../../services/carrito.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, NavbarComponent, FooterComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  libros: Libro[] = [];
  loading: boolean = false;

  constructor(
    private libroService: LibroService,
    private carritoService: CarritoService
  ) {}

  ngOnInit(): void {
    this.loadLibros();
  }

  loadLibros(): void {
    this.loading = true;
    
    this.libroService.getLibros().subscribe({
      next: (data) => {
        this.libros = data;
        this.loading = false;
        console.log('Libros cargados:', data);
      },
      error: (error) => {
        console.error('Error al cargar libros:', error);
        this.loading = false;
      }
    });
  }

  agregarAlCarrito(libro: Libro): void {
    this.carritoService.agregarItem(libro, 1);
    alert(`${libro.titulo} agregado al carrito`);
    
    // Recargar página para actualizar contador del navbar
    window.location.reload();
  }
}