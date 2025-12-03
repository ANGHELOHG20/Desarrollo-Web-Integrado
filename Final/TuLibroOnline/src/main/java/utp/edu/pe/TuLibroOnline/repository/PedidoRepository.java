package utp.edu.pe.TuLibroOnline.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import utp.edu.pe.TuLibroOnline.entity.Pedido;

public interface PedidoRepository extends JpaRepository<Pedido, Integer> {
    List<Pedido> findByUsuario(utp.edu.pe.TuLibroOnline.entity.Usuario usuario);
}