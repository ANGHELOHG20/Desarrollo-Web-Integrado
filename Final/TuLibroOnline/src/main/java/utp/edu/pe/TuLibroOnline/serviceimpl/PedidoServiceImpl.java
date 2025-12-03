package utp.edu.pe.TuLibroOnline.serviceimpl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import utp.edu.pe.TuLibroOnline.entity.DetallePedido;
import utp.edu.pe.TuLibroOnline.entity.Pedido;
import utp.edu.pe.TuLibroOnline.repository.DetallePedidoRepository;
import utp.edu.pe.TuLibroOnline.repository.PedidoRepository;
import utp.edu.pe.TuLibroOnline.service.PedidoService;

import java.util.List;

@Service
public class PedidoServiceImpl implements PedidoService {

    @Autowired
    private PedidoRepository pedidoRepository;

    @Autowired
    private DetallePedidoRepository detallePedidoRepository;

    @Override
    public Pedido guardarPedido(Pedido pedido) {
        return pedidoRepository.save(pedido);
    }

    @Override
    public DetallePedido guardarDetalle(DetallePedido detallePedido) {
        return detallePedidoRepository.save(detallePedido);
    }

    @Override
    public List<Pedido> findAll() {
        return pedidoRepository.findAll();
    }

    @Override
    public Pedido findById(Integer id) {
        return pedidoRepository.findById(id).orElse(null);
    }

    @Override
    public List<Pedido> findByUsuario(utp.edu.pe.TuLibroOnline.entity.Usuario usuario) {
        return pedidoRepository.findByUsuario(usuario);
    }
}