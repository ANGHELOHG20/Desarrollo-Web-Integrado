package utp.edu.pe.TuLibroOnline.entity.state;

import utp.edu.pe.TuLibroOnline.entity.Pedido;

public class ProcesandoState implements EstadoPedido {

    @Override
    public void avanzar(Pedido pedido) {
        // De "PROCESANDO", el siguiente estado es "ENVIADO"
        pedido.setEstadoInterno(new EnviadoState());
    }

    @Override
    public void cancelar(Pedido pedido) {
        // Un pedido en procesamiento puede ser cancelado
        pedido.setEstadoInterno(new CanceladoState());
    }

    @Override
    public String getNombreEstado() {
        return "PROCESANDO";
    }
}