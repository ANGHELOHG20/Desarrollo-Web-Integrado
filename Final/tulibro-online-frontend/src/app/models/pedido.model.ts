export interface Pedido {
  id: number;
  usuario: {
    nombre: string;
    apellido: string;
  };
  fechaPedido: Date;
  estadoPedido: string;
  total: number;
}