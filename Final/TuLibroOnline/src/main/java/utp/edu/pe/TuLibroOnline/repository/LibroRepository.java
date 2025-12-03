package utp.edu.pe.TuLibroOnline.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import utp.edu.pe.TuLibroOnline.entity.Libro;

@Repository
public interface LibroRepository extends JpaRepository<Libro, Long> {
    List<Libro> findByActivoTrue();
    List<Libro> findByCategoriaIdAndActivoTrue(Integer categoriaId);
}
