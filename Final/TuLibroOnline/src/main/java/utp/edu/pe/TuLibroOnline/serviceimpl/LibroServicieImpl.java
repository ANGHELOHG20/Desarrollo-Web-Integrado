package utp.edu.pe.TuLibroOnline.serviceimpl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import utp.edu.pe.TuLibroOnline.service.LibroService;
import utp.edu.pe.TuLibroOnline.entity.Libro;
import utp.edu.pe.TuLibroOnline.repository.LibroRepository;

import java.util.List;

@Service
public class LibroServicieImpl implements LibroService {

    @Autowired
    private LibroRepository repository;

    @Override
    public List<Libro> listarTodosLosLibros() {
        return repository.findAll();
    }

    @Override
    public Libro guardar(Libro libro) {
        return repository.save(libro);
    }

    @Override
    public Libro buscarPorId(Long id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public void eliminar(Long id) {
        repository.deleteById(id);
    }

    @Override
    public Libro desactivarLibro(Long id, boolean activo) {
        Libro libro = repository.findById(id).orElse(null);
        if (libro != null) {
            libro.setActivo(activo);
            return repository.save(libro);
        }
        return null;
    }

    @Override
    public List<Libro> listarLibrosActivosPorCategoria(Integer categoriaId) {
        return repository.findByCategoriaIdAndActivoTrue(categoriaId);
    }
}


