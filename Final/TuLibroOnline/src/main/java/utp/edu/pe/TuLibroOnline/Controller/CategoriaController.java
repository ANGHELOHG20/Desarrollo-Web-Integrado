package utp.edu.pe.TuLibroOnline.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import utp.edu.pe.TuLibroOnline.entity.Categoria;
import utp.edu.pe.TuLibroOnline.service.CategoriaService;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/categorias")
@CrossOrigin(origins = "http://localhost:4200")
public class CategoriaController {

    @Autowired
    private CategoriaService categoriaService;

    // Listar todas las categorías
    @GetMapping
    public ResponseEntity<List<Categoria>> listarCategorias() {
        return ResponseEntity.ok(categoriaService.listarTodas());
    }

    // Obtener categoría por ID
    @GetMapping("/{id}")
    public ResponseEntity<?> obtenerCategoria(@PathVariable Integer id) {
        Categoria categoria = categoriaService.buscarPorId(id);
        if (categoria != null) {
            return ResponseEntity.ok(categoria);
        }
        return ResponseEntity.notFound().build();
    }

    // Crear categoría
    @PostMapping
    public ResponseEntity<?> crearCategoria(@RequestBody Categoria categoria) {
        Categoria nuevaCategoria = categoriaService.guardar(categoria);
        Map<String, Object> response = new HashMap<>();
        response.put("mensaje", "Categoría creada exitosamente");
        response.put("categoria", nuevaCategoria);
        return ResponseEntity.ok(response);
    }

    // Actualizar categoría
    @PutMapping("/{id}")
    public ResponseEntity<?> actualizarCategoria(@PathVariable Integer id, 
                                                   @RequestBody Categoria categoria) {
        categoria.setId(id);
        Categoria categoriaActualizada = categoriaService.guardar(categoria);
        Map<String, Object> response = new HashMap<>();
        response.put("mensaje", "Categoría actualizada exitosamente");
        response.put("categoria", categoriaActualizada);
        return ResponseEntity.ok(response);
    }

    // Eliminar categoría
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminarCategoria(@PathVariable Integer id) {
        categoriaService.eliminar(id);
        Map<String, String> response = new HashMap<>();
        response.put("mensaje", "Categoría eliminada exitosamente");
        return ResponseEntity.ok(response);
    }
}