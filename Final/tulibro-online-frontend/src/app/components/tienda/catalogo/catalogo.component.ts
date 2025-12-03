import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { Libro } from '../../../models/libro.model';
import { Categoria } from '../../../models/categoria.model';
import { LibroService } from '../../../services/libro.service';
import { CategoriaService } from '../../../services/categoria.service';
import { CarritoService } from '../../../services/carrito.service';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent, FooterComponent],
  templateUrl: './catalogo.component.html',
  styleUrls: ['./catalogo.component.css']
})
export class CatalogoComponent implements OnInit {
  libros: Libro[] = [];
  librosFiltrados: Libro[] = [];
  categorias: Categoria[] = [];
  searchTerm: string = '';
  categoriaSeleccionadaId: number | string = '';
  loading: boolean = false;

  constructor(
    private libroService: LibroService,
    private categoriaService: CategoriaService,
    private carritoService: CarritoService
  ) {}

  ngOnInit(): void {
    this.loadCategorias();
    this.loadLibros();
  }

  loadCategorias(): void {
    this.categoriaService.getCategorias().subscribe({
      next: (data) => {
        this.categorias = data;
        console.log('Categorías cargadas:', data);
      },
      error: (error) => {
        console.error('Error al cargar categorías:', error);
      }
    });
  }

  loadLibros(): void {
    this.loading = true;
    
    this.libroService.getLibros().subscribe({
      next: (data) => {
        this.libros = data;
        this.librosFiltrados = data;
        this.loading = false;
        console.log('Libros cargados:', data);
      },
      error: (error) => {
        console.error('Error al cargar libros:', error);
        this.loading = false;
      }
    });
  }

  filtrarLibros(): void {
    let librosFiltrados = [...this.libros];

    // Filtrar por búsqueda de texto
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      librosFiltrados = librosFiltrados.filter(libro =>
        libro.titulo.toLowerCase().includes(term) ||
        libro.autor.toLowerCase().includes(term)
      );
    }

    // Filtrar por categoría
    if (this.categoriaSeleccionadaId) {
      librosFiltrados = librosFiltrados.filter(libro =>
        libro.categoria?.id === Number(this.categoriaSeleccionadaId)
      );
    }

    this.librosFiltrados = librosFiltrados;
  }

  limpiarFiltros(): void {
    this.searchTerm = '';
    this.categoriaSeleccionadaId = '';
    this.librosFiltrados = this.libros;
  }

  agregarAlCarrito(libro: Libro): void {
    if (!libro.activo) {
      alert(`"${libro.titulo}" no está disponible para la compra.`);
      return;
    }
    this.carritoService.agregarItem(libro, 1);
    alert(`${libro.titulo} agregado al carrito`);
    window.location.reload();
  }
}