package utp.edu.pe.TuLibroOnline.service;

import java.util.List;

import utp.edu.pe.TuLibroOnline.entity.Usuario;
import utp.edu.pe.TuLibroOnline.entity.DetallePedido;
import utp.edu.pe.TuLibroOnline.entity.Pedido;

public interface PedidoService {
    Pedido guardarPedido(Pedido pedido);
    DetallePedido guardarDetalle(DetallePedido detallePedido);
    List<Pedido> findAll();
    Pedido findById(Integer id);
    List<Pedido> findByUsuario(Usuario usuario);
}