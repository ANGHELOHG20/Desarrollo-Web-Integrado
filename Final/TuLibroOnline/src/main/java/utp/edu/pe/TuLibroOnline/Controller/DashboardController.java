package utp.edu.pe.TuLibroOnline.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import utp.edu.pe.TuLibroOnline.repository.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:4200")
public class DashboardController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private LibroRepository libroRepository;

    @Autowired
    private CategoriaRepository categoriaRepository;

    @Autowired
    private PedidoRepository pedidoRepository;

    @Autowired
    private RolRepository rolRepository;

    // Obtener estadísticas del dashboard
    @GetMapping("/estadisticas")
    public ResponseEntity<?> obtenerEstadisticas() {
        Map<String, Object> estadisticas = new HashMap<>();

        // Contar administradores
        long administradores = usuarioRepository.countByRol_Nombre("ADMINISTRADOR");

        // Contar clientes
        long clientes = usuarioRepository.countByRol_Nombre("CLIENTE");

        estadisticas.put("administradores", administradores);
        estadisticas.put("clientes", clientes);
        estadisticas.put("proveedores", 0); // Por ahora en 0
        estadisticas.put("categorias", categoriaRepository.count());
        estadisticas.put("productos", libroRepository.count());
        estadisticas.put("ventas", pedidoRepository.count());

        return ResponseEntity.ok(estadisticas);
    }
}
