import { Libro } from './libro.model';

export interface CarritoItem {
  libro: Libro;
  cantidad: number;
}