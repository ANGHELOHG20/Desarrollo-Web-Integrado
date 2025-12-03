package utp.edu.pe.TuLibroOnline.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import utp.edu.pe.TuLibroOnline.entity.Libro;
import utp.edu.pe.TuLibroOnline.service.LibroService;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:4200")
public class InicioController {

    @Autowired
    private LibroService libroService;

    // Obtener libro por ID
    @GetMapping("/libros/{id}")
    public ResponseEntity<?> obtenerLibro(@PathVariable Long id) {
        Libro libro = libroService.buscarPorId(id);
        if (libro != null) {
            return ResponseEntity.ok(libro);
        }
        return ResponseEntity.notFound().build();
    }
}