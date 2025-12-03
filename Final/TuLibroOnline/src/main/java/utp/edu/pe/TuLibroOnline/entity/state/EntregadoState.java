package utp.edu.pe.TuLibroOnline.entity.state;

import utp.edu.pe.TuLibroOnline.entity.Pedido;

public class EntregadoState implements EstadoPedido {

    @Override
    public void avanzar(Pedido pedido) {

    }

    @Override
    public void cancelar(Pedido pedido) {
        // No se puede cancelar un pedido ya entregado.
        throw new IllegalStateException("No se puede cancelar un pedido que ya fue entregado.");
    }

    @Override
    public String getNombreEstado() {
        return "ENTREGADO";
    }
}