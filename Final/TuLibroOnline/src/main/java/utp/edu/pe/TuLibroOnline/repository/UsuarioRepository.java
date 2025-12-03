package utp.edu.pe.TuLibroOnline.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import utp.edu.pe.TuLibroOnline.entity.Usuario;

import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Integer> {
    Optional<Usuario> findByEmail(String email);
    long countByRol_Nombre(String nombreRol);
}
