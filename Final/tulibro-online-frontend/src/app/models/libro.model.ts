import { Categoria } from './categoria.model';

export interface Libro {
  id: number;
  titulo: string;
  autor: string;
  descripcion?: string;
  precio: number;
  stock: number;
  imagenUrl?: string;
  categoria?: Categoria;
  activo?: boolean; // Added activo property
}