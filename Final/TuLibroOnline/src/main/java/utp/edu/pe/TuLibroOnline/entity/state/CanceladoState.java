package utp.edu.pe.TuLibroOnline.entity.state;

import utp.edu.pe.TuLibroOnline.entity.Pedido;

public class CanceladoState implements EstadoPedido {

    @Override
    public void avanzar(Pedido pedido) {
        // Un pedido cancelado no puede avanzar en el flujo.
        throw new IllegalStateException("Un pedido cancelado no puede avanzar.");
    }

    @Override
    public void cancelar(Pedido pedido) {
        // Ya está cancelado, no hace nada.
    }

    @Override
    public String getNombreEstado() {
        return "CANCELADO";
    }
}