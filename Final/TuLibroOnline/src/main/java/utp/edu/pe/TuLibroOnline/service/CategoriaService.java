package utp.edu.pe.TuLibroOnline.service;

import utp.edu.pe.TuLibroOnline.entity.Categoria;
import java.util.List;

public interface CategoriaService {
    List<Categoria> listarTodas();
    Categoria buscarPorId(Integer id);
    Categoria guardar(Categoria categoria);
    void eliminar(Integer id);
}