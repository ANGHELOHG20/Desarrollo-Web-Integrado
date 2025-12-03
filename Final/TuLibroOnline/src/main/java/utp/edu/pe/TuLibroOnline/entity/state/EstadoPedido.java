package utp.edu.pe.TuLibroOnline.entity.state;

import utp.edu.pe.TuLibroOnline.entity.Pedido;


public interface EstadoPedido {

    void avanzar(Pedido pedido);


    void cancelar(Pedido pedido);

    String getNombreEstado();
}