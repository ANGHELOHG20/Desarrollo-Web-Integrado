package utp.edu.pe.TuLibroOnline.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import utp.edu.pe.TuLibroOnline.entity.Categoria;
import utp.edu.pe.TuLibroOnline.entity.Libro;
import utp.edu.pe.TuLibroOnline.service.CategoriaService;
import utp.edu.pe.TuLibroOnline.service.LibroService;
import utp.edu.pe.TuLibroOnline.service.UploadService;

import java.io.IOException;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/libros")
@CrossOrigin(origins = "http://localhost:4200")
public class LibroController {

    @Autowired
    private LibroService libroService;

    @Autowired
    private CategoriaService categoriaService;

    @Autowired
    private UploadService uploadService;

    // Listar todos los libros
    @GetMapping
    public ResponseEntity<List<Libro>> listarTodosLosLibros() {
        return ResponseEntity.ok(libroService.listarTodosLosLibros());
    }

    // Guardar libro (crear o actualizar)
    @PostMapping("/guardar")
    public ResponseEntity<?> guardarLibro(
            @RequestParam(value = "id", required = false) Long id,
            @RequestParam("titulo") String titulo,
            @RequestParam("autor") String autor,
            @RequestParam(value = "descripcion", required = false) String descripcion,
            @RequestParam("precio") BigDecimal precio,
            @RequestParam("stock") Integer stock,
            @RequestParam(value = "categoriaId", required = false) Integer categoriaId,
            @RequestParam(value = "imagen", required = false) MultipartFile file) {

        Libro libro;
        
        // Si tiene ID, es edición
        if (id != null) {
            libro = libroService.buscarPorId(id);
            if (libro == null) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Libro no encontrado");
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
            }
        } else {
            // Si no tiene ID, es nuevo
            libro = new Libro();
        }

        // Actualizar datos del libro
        libro.setTitulo(titulo);
        libro.setAutor(autor);
        libro.setDescripcion(descripcion);
        libro.setPrecio(precio);
        libro.setStock(stock);

        // Asignar categoría si existe
        if (categoriaId != null) {
            Categoria categoria = categoriaService.buscarPorId(categoriaId);
            if (categoria != null) {
                libro.setCategoria(categoria);
            }
        }

        // Manejo de imagen
        if (file != null && !file.isEmpty()) {
            // Si el libro ya tenía una imagen, la eliminamos
            if (libro.getImagenUrl() != null) {
                uploadService.deleteImage(libro.getImagenUrl());
            }

            try {
                String imageName = uploadService.saveImage(file);
                libro.setImagenUrl(imageName);
            } catch (IOException e) {
                e.printStackTrace();
                Map<String, String> error = new HashMap<>();
                error.put("error", "Error al guardar imagen");
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
            }
        }

        Libro libroGuardado = libroService.guardar(libro);

        Map<String, Object> response = new HashMap<>();
        response.put("mensaje", "Libro guardado exitosamente");
        response.put("libro", libroGuardado);
        return ResponseEntity.ok(response);
    }

    // Actualizar libro (alternativa con JSON)
    @PutMapping("/{id}")
    public ResponseEntity<?> actualizarLibro(
            @PathVariable Long id,
            @RequestParam("titulo") String titulo,
            @RequestParam("autor") String autor,
            @RequestParam(value = "descripcion", required = false) String descripcion,
            @RequestParam("precio") BigDecimal precio,
            @RequestParam("stock") Integer stock,
            @RequestParam(value = "categoriaId", required = false) Integer categoriaId,
            @RequestParam(value = "imagen", required = false) MultipartFile file) {

        Libro libro = libroService.buscarPorId(id);
        if (libro == null) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Libro no encontrado");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }

        libro.setTitulo(titulo);
        libro.setAutor(autor);
        libro.setDescripcion(descripcion);
        libro.setPrecio(precio);
        libro.setStock(stock);

        // Asignar categoría
        if (categoriaId != null) {
            Categoria categoria = categoriaService.buscarPorId(categoriaId);
            if (categoria != null) {
                libro.setCategoria(categoria);
            }
        }

        // Manejo de imagen
        if (file != null && !file.isEmpty()) {
            if (libro.getImagenUrl() != null) {
                uploadService.deleteImage(libro.getImagenUrl());
            }

            try {
                String imageName = uploadService.saveImage(file);
                libro.setImagenUrl(imageName);
            } catch (IOException e) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Error al guardar imagen");
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
            }
        }

        Libro libroActualizado = libroService.guardar(libro);

        Map<String, Object> response = new HashMap<>();
        response.put("mensaje", "Libro actualizado exitosamente");
        response.put("libro", libroActualizado);
        return ResponseEntity.ok(response);
    }

    // Desactivar/Activar libro
    @PutMapping("/{id}/estado/{activo}")
    public ResponseEntity<?> cambiarEstadoLibro(@PathVariable Long id, @PathVariable boolean activo) {
        Libro libro = libroService.desactivarLibro(id, activo);
        if (libro != null) {
            Map<String, Object> response = new HashMap<>();
            response.put("mensaje", "Estado del libro actualizado exitosamente");
            response.put("libro", libro);
            return ResponseEntity.ok(response);
        }
        Map<String, String> error = new HashMap<>();
        error.put("error", "Libro no encontrado");
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
    }

    // Eliminar libro
    @DeleteMapping("/eliminar/{id}")
    public ResponseEntity<?> eliminarLibro(@PathVariable Long id) {
        Libro libro = libroService.buscarPorId(id);
        if (libro != null && libro.getImagenUrl() != null) {
            uploadService.deleteImage(libro.getImagenUrl());
        }
        libroService.eliminar(id);

        Map<String, String> response = new HashMap<>();
        response.put("mensaje", "Libro eliminado exitosamente");
        return ResponseEntity.ok(response);
    }

    // Obtener libros por categoría
    @GetMapping("/categoria/{categoriaId}")
    public ResponseEntity<?> listarLibrosActivosPorCategoria(@PathVariable Integer categoriaId) {
        List<Libro> libros = libroService.listarLibrosActivosPorCategoria(categoriaId);
        if (libros.isEmpty()) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "No se encontraron libros activos para esta categoría o la categoría no existe.");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
        return ResponseEntity.ok(libros);
    }

    // Buscar libros
    @GetMapping("/buscar")
    public ResponseEntity<?> buscarLibros(@RequestParam("q") String termino) {
        // Por ahora retorna todos, pero puedes implementar búsqueda personalizada
        return ResponseEntity.ok(libroService.listarTodosLosLibros());
    }
}