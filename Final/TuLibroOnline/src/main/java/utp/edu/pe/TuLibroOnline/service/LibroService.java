package utp.edu.pe.TuLibroOnline.service;

import java.util.List;

import utp.edu.pe.TuLibroOnline.entity.Libro;

public interface LibroService {
    public List<Libro> listarTodosLosLibros();
    Libro guardar(Libro libro);
    Libro buscarPorId(Long id);
    void eliminar(Long id);
    Libro desactivarLibro(Long id, boolean activo);
    List<Libro> listarLibrosActivosPorCategoria(Integer categoriaId);
}
