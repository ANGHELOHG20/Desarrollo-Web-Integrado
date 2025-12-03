package utp.edu.pe.TuLibroOnline.entity.state;

import utp.edu.pe.TuLibroOnline.entity.Pedido;

public class EnviadoState implements EstadoPedido {

    @Override
    public void avanzar(Pedido pedido) {
        pedido.setEstadoInterno(new EntregadoState());
    }

    @Override
    public void cancelar(Pedido pedido) {
        throw new IllegalStateException("No se puede cancelar un pedido que ya ha sido enviado.");
    }

    @Override
    public String getNombreEstado() {
        return "ENVIADO";
    }
}
