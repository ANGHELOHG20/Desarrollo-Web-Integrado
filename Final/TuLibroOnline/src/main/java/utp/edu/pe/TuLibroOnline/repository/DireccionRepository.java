package utp.edu.pe.TuLibroOnline.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import utp.edu.pe.TuLibroOnline.entity.Direccion;
import utp.edu.pe.TuLibroOnline.entity.Usuario;

import java.util.List;

public interface DireccionRepository extends JpaRepository<Direccion, Integer> {
    // Método para encontrar todas las direcciones de un usuario específico
    List<Direccion> findByUsuario(Usuario usuario);
}