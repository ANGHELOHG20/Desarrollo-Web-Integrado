package utp.edu.pe.TuLibroOnline.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;

import utp.edu.pe.TuLibroOnline.entity.*;
import utp.edu.pe.TuLibroOnline.repository.DireccionRepository;
import utp.edu.pe.TuLibroOnline.service.PedidoService;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/pedidos")
@CrossOrigin(origins = "http://localhost:4200")
public class PedidoController {

    @Autowired
    private PedidoService pedidoService;

    @Autowired
    private DireccionRepository direccionRepository;

    // Obtener mis pedidos (Usuario autenticado)
    @GetMapping("/mis-pedidos")
    public ResponseEntity<List<Pedido>> obtenerMisPedidos(@AuthenticationPrincipal utp.edu.pe.TuLibroOnline.entity.Usuario usuario) {
        if (usuario == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        return ResponseEntity.ok(pedidoService.findByUsuario(usuario));
    }

    // Obtener todos los pedidos (Admin)
    @GetMapping
    public ResponseEntity<List<Pedido>> obtenerTodosPedidos() {
        return ResponseEntity.ok(pedidoService.findAll());
    }

    // Obtener pedido por ID
    @GetMapping("/{id}")
    public ResponseEntity<?> obtenerPedidoPorId(@PathVariable Integer id) {
        Pedido pedido = pedidoService.findById(id);
        if (pedido != null) {
            return ResponseEntity.ok(pedido);
        }
        Map<String, String> error = new HashMap<>();
        error.put("error", "Pedido no encontrado");
        return ResponseEntity.notFound().build();
    }

    // Avanzar estado del pedido
    @PutMapping("/avanzar/{id}")
    public ResponseEntity<?> avanzarPedido(@PathVariable Integer id) {
        Pedido pedido = pedidoService.findById(id);
        
        if (pedido != null) {
            try {
                pedido.avanzarPedido();
                pedidoService.guardarPedido(pedido);
                
                Map<String, String> response = new HashMap<>();
                response.put("mensaje", "Pedido #" + id + " avanzado correctamente");
                return ResponseEntity.ok(response);
            } catch (IllegalStateException e) {
                Map<String, String> error = new HashMap<>();
                error.put("error", e.getMessage());
                return ResponseEntity.badRequest().body(error);
            }
        }
        
        Map<String, String> error = new HashMap<>();
        error.put("error", "Pedido no encontrado");
        return ResponseEntity.notFound().build();
    }

    // Cancelar pedido
    @PutMapping("/cancelar/{id}")
    public ResponseEntity<?> cancelarPedido(@PathVariable Integer id) {
        Pedido pedido = pedidoService.findById(id);
        
        if (pedido != null) {
            try {
                pedido.cancelarPedido();
                pedidoService.guardarPedido(pedido);
                
                Map<String, String> response = new HashMap<>();
                response.put("mensaje", "Pedido #" + id + " cancelado correctamente");
                return ResponseEntity.ok(response);
            } catch (IllegalStateException e) {
                Map<String, String> error = new HashMap<>();
                error.put("error", e.getMessage());
                return ResponseEntity.badRequest().body(error);
            }
        }
        
        Map<String, String> error = new HashMap<>();
        error.put("error", "Pedido no encontrado");
        return ResponseEntity.notFound().build();
    }
}