import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeaderAdminComponent } from '../../shared/header-admin/header-admin.component';
import { SidebarComponent } from '../../shared/sidebar/sidebar.component';
import { Libro } from '../../../models/libro.model';
import { Categoria } from '../../../models/categoria.model';
import { LibroService } from '../../../services/libro.service';
import { CategoriaService } from '../../../services/categoria.service';

declare var bootstrap: any;

@Component({
  selector: 'app-libros',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderAdminComponent, SidebarComponent],
  templateUrl: './libros.component.html',
  styleUrls: ['./libros.component.css']
})
export class LibrosComponent implements OnInit {
  libros: Libro[] = [];
  categorias: Categoria[] = [];
  libroActual: Libro = this.getLibroVacio();
  categoriaSeleccionadaId: number | string = '';
  modoEdicion: boolean = false;
  selectedFile: File | null = null;
  previewUrl: string | null = null;
  loading: boolean = false;
  
  private modal: any;

  constructor(
    private libroService: LibroService,
    private categoriaService: CategoriaService
  ) {}

  ngOnInit(): void {
    this.loadCategorias();
    this.loadLibros();
  }

  getLibroVacio(): Libro {
    return {
      id: 0,
      titulo: '',
      autor: '',
      descripcion: '',
      precio: 0,
      stock: 0,
      imagenUrl: '',
      categoria: undefined
    };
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
        this.loading = false;
        console.log('Libros cargados:', data);
        console.log('Inspección de libros con categorías:', this.libros);
      },
      error: (error) => {
        console.error('Error al cargar libros:', error);
        this.loading = false;
      }
    });
  }

  abrirModalNuevo(): void {
    this.modoEdicion = false;
    this.libroActual = this.getLibroVacio();
    this.categoriaSeleccionadaId = '';
    this.selectedFile = null;
    this.previewUrl = null;
    this.abrirModal();
  }

  abrirModalEditar(libro: Libro): void {
    this.modoEdicion = true;
    this.libroActual = { ...libro };
    this.categoriaSeleccionadaId = libro.categoria?.id || '';
    this.selectedFile = null;
    
    // Mostrar imagen actual si existe
    if (libro.imagenUrl) {
      this.previewUrl = 'http://localhost:8081/uploads/' + libro.imagenUrl;
    } else {
      this.previewUrl = null;
    }
    
    this.abrirModal();
  }

  abrirModal(): void {
    const modalElement = document.getElementById('modalLibro');
    if (modalElement) {
      this.modal = new bootstrap.Modal(modalElement);
      this.modal.show();
    }
  }

  cerrarModal(): void {
    if (this.modal) {
      this.modal.hide();
    }
    this.libroActual = this.getLibroVacio();
    this.categoriaSeleccionadaId = '';
    this.selectedFile = null;
    this.previewUrl = null;
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      
      // Generar vista previa
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.previewUrl = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  guardarLibro(): void {
    // Asignar la categoría seleccionada al libro
    if (this.categoriaSeleccionadaId) {
      const categoriaEncontrada = this.categorias.find(
        c => c.id === Number(this.categoriaSeleccionadaId)
      );
      if (categoriaEncontrada) {
        this.libroActual.categoria = categoriaEncontrada;
      }
    }

    this.loading = true;

    if (this.modoEdicion) {
      // Actualizar libro existente
      this.libroService.actualizarLibro(
        this.libroActual.id,
        this.libroActual,
        this.selectedFile || undefined
      ).subscribe({
        next: (response) => {
          console.log('Libro actualizado:', response);
          this.loading = false;
          alert('Libro actualizado exitosamente');
          this.cerrarModal();
          this.loadLibros();
        },
        error: (error) => {
          console.error('Error al actualizar libro:', error);
          this.loading = false;
          alert('Error al actualizar el libro');
        }
      });
    } else {
      // Crear nuevo libro
      this.libroService.crearLibro(
        this.libroActual,
        this.selectedFile || undefined
      ).subscribe({
        next: (response) => {
          console.log('Libro creado:', response);
          this.loading = false;
          alert('Libro creado exitosamente');
          this.cerrarModal();
          this.loadLibros();
        },
        error: (error) => {
          console.error('Error al crear libro:', error);
          this.loading = false;
          alert('Error al crear el libro');
        }
      });
    }
  }

  eliminarLibro(id: number): void {
    if (confirm('¿Estás seguro de eliminar este libro?')) {
      this.loading = true;
      
      this.libroService.eliminarLibro(id).subscribe({
        next: () => {
          console.log('Libro eliminado');
          this.loading = false;
          alert('Libro eliminado exitosamente');
          this.loadLibros();
        },
        error: (error) => {
          console.error('Error al eliminar libro:', error);
          this.loading = false;
          alert('Error al eliminar el libro');
        }
      });
    }
  }

  cambiarEstadoLibro(id: number, activo: boolean): void {
    const confirmMessage = activo 
      ? '¿Estás seguro de activar este libro?' 
      : '¿Estás seguro de desactivar este libro?';
      
    if (confirm(confirmMessage)) {
      this.loading = true;
      this.libroService.desactivarLibro(id, activo).subscribe({
        next: () => {
          console.log(`Libro ${activo ? 'activado' : 'desactivado'}`);
          this.loading = false;
          alert(`Libro ${activo ? 'activado' : 'desactivado'} exitosamente`);
          this.loadLibros();
        },
        error: (error) => {
          console.error(`Error al ${activo ? 'activar' : 'desactivar'} libro:`, error);
          this.loading = false;
          alert(`Error al ${activo ? 'activar' : 'desactivar'} el libro`);
        }
      });
    }
  }
}