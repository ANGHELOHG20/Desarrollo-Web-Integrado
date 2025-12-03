export interface Usuario {
  id?: number;
  nombre: string;
  apellido: string;
  email: string;
  telefono?: string;
  direccion?: string;
  password: string;
  rol?: string; // Propiedad rol añadida
}