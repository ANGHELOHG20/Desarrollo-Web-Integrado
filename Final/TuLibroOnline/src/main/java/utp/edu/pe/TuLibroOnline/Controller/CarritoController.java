package utp.edu.pe.TuLibroOnline.Controller;

import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import utp.edu.pe.TuLibroOnline.entity.*;
import org.springframework.http.HttpStatus;
import utp.edu.pe.TuLibroOnline.repository.DireccionRepository;
import utp.edu.pe.TuLibroOnline.service.LibroService;
import utp.edu.pe.TuLibroOnline.service.PedidoService;

import java.math.BigDecimal;
import java.util.*;

@RestController
@RequestMapping("/api/carrito")
@CrossOrigin(origins = "http://localhost:4200")
public class CarritoController {

    @Autowired
    private LibroService libroService;

    @Autowired
    private PedidoService pedidoService;

    @Autowired
    private DireccionRepository direccionRepository;

    // Agregar libro al carrito
    @PostMapping("/agregar")
    public ResponseEntity<?> agregarAlCarrito(@RequestBody Map<String, Object> datos, HttpSession session) {
        Long id = Long.valueOf(datos.get("id").toString());
        int cantidad = datos.containsKey("cantidad") ? (Integer) datos.get("cantidad") : 1;
        
        List<ItemCarrito> carrito = (List<ItemCarrito>) session.getAttribute("carrito");
        if (carrito == null) {
            carrito = new ArrayList<>();
        }

        Libro libro = libroService.buscarPorId(id);
        if (libro == null || !libro.isActivo()) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Libro no disponible o no encontrado.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
        // Si el libro es válido y activo, proceder a añadirlo al carrito
        Optional<ItemCarrito> itemExistente = carrito.stream()
            .filter(item -> item.getLibro().getId().equals(id))
            .findFirst();

        if (itemExistente.isPresent()) {
            itemExistente.get().setCantidad(itemExistente.get().getCantidad() + cantidad);
        } else {
            carrito.add(new ItemCarrito(libro, cantidad));
        }
        // La llave de cierre del método continuar aquí
        
        session.setAttribute("carrito", carrito);
        
        Map<String, Object> response = new HashMap<>();
        response.put("mensaje", "Libro agregado al carrito");
        response.put("carrito", carrito);
        return ResponseEntity.ok(response);
    }

    // Ver carrito
    @GetMapping
    public ResponseEntity<?> verCarrito(HttpSession session) {
        List<ItemCarrito> carrito = (List<ItemCarrito>) session.getAttribute("carrito");
        if (carrito == null) {
            carrito = new ArrayList<>();
        }

        BigDecimal total = carrito.stream()
                .map(ItemCarrito::getSubtotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Map<String, Object> response = new HashMap<>();
        response.put("carrito", carrito);
        response.put("total", total);
        return ResponseEntity.ok(response);
    }

    // Eliminar del carrito
    @DeleteMapping("/eliminar/{id}")
    public ResponseEntity<?> eliminarDelCarrito(@PathVariable Long id, HttpSession session) {
        List<ItemCarrito> carrito = (List<ItemCarrito>) session.getAttribute("carrito");
        if (carrito != null) {
            carrito.removeIf(item -> item.getLibro().getId().equals(id));
        }

        session.setAttribute("carrito", carrito);
        
        Map<String, String> response = new HashMap<>();
        response.put("mensaje", "Item eliminado del carrito");
        return ResponseEntity.ok(response);
    }

    // Guardar pedido
    @PostMapping("/pedido/guardar")
    public ResponseEntity<?> guardarPedido(HttpSession session, @AuthenticationPrincipal Usuario usuario) {
        List<ItemCarrito> carrito = (List<ItemCarrito>) session.getAttribute("carrito");
        
        if (carrito == null || carrito.isEmpty() || usuario == null) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Carrito vacío o usuario no autenticado");
            return ResponseEntity.badRequest().body(error);
        }

        // Validar que todos los libros en el carrito sigan activos
        for (ItemCarrito item : carrito) {
            Libro libroActualizado = libroService.buscarPorId(item.getLibro().getId());
            if (libroActualizado == null || !libroActualizado.isActivo()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "El libro '" + item.getLibro().getTitulo() + "' ya no está disponible para la compra.");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
            }
            // Actualizar la referencia del libro en el item del carrito con el libro actualizado de la base de datos
            item.setLibro(libroActualizado);
        }

        // Obtener o crear dirección
        List<Direccion> direcciones = direccionRepository.findByUsuario(usuario);
        Direccion direccionDeEnvio;

        String direccionUsuario = (usuario.getDireccion() != null && !usuario.getDireccion().trim().isEmpty()) ? usuario.getDireccion() : "No especificada";
        String ciudadUsuario = (usuario.getCiudad() != null && !usuario.getCiudad().trim().isEmpty()) ? usuario.getCiudad() : "Lima"; // Asumiendo que Usuario tiene getCiudad()
        String paisUsuario = (usuario.getPais() != null && !usuario.getPais().trim().isEmpty()) ? usuario.getPais() : "Perú"; // Asumiendo que Usuario tiene getPais()


        if (direcciones.isEmpty()) {
            direccionDeEnvio = new Direccion();
            direccionDeEnvio.setUsuario(usuario);
            direccionDeEnvio.setDireccionCompleta(direccionUsuario);
            direccionDeEnvio.setCiudad(ciudadUsuario);
            direccionDeEnvio.setPais(paisUsuario);
            direccionRepository.save(direccionDeEnvio);
        } else {
            direccionDeEnvio = direcciones.get(0);
            // Actualizar la dirección si los datos del usuario son más recientes
            boolean changed = false;
            if (!direccionDeEnvio.getDireccionCompleta().equals(direccionUsuario)) {
                direccionDeEnvio.setDireccionCompleta(direccionUsuario);
                changed = true;
            }
            if (!direccionDeEnvio.getCiudad().equals(ciudadUsuario)) {
                direccionDeEnvio.setCiudad(ciudadUsuario);
                changed = true;
            }
            if (!direccionDeEnvio.getPais().equals(paisUsuario)) {
                direccionDeEnvio.setPais(paisUsuario);
                changed = true;
            }
            if (changed) {
                direccionRepository.save(direccionDeEnvio);
            }
        }
        
        try {
            // Crear pedido
            BigDecimal total = carrito.stream()
                    .map(ItemCarrito::getSubtotal)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);

            Pedido pedido = new Pedido();
            pedido.setFechaPedido(new Date());
            pedido.setEstadoPedido("PROCESANDO");
            pedido.setTotal(total);
            pedido.setUsuario(usuario);
            pedido.setDireccionEnvio(direccionDeEnvio);
            pedido = pedidoService.guardarPedido(pedido);

            // Crear detalles
            for (ItemCarrito item : carrito) {
                DetallePedido detalle = new DetallePedido();
                detalle.setCantidad(item.getCantidad());
                detalle.setPrecioUnitario(item.getLibro().getPrecio());
                detalle.setLibro(item.getLibro());
                detalle.setPedido(pedido);
                pedidoService.guardarDetalle(detalle);
            }

            session.removeAttribute("carrito");
            
            Map<String, Object> response = new HashMap<>();
            response.put("mensaje", "Pedido creado exitosamente");
            response.put("pedido", pedido);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            e.printStackTrace(); // Imprime la traza para depuración en el servidor
            Map<String, String> error = new HashMap<>();
            error.put("error", "Error interno del servidor al procesar el pedido: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Obtener datos de confirmación
    @GetMapping("/confirmar")
    public ResponseEntity<?> obtenerDatosConfirmacion(HttpSession session, @AuthenticationPrincipal Usuario usuario) {
        List<ItemCarrito> carrito = (List<ItemCarrito>) session.getAttribute("carrito");
        
        if (carrito == null || carrito.isEmpty()) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Carrito vacío");
            return ResponseEntity.badRequest().body(error);
        }

        List<Direccion> direcciones = direccionRepository.findByUsuario(usuario);
        Direccion direccionDeEnvio;

        if (direcciones.isEmpty()) {
            direccionDeEnvio = new Direccion();
            direccionDeEnvio.setUsuario(usuario);
            direccionDeEnvio.setDireccionCompleta(usuario.getDireccion() != null ? usuario.getDireccion() : "No especificada");
            direccionDeEnvio.setCiudad("Lima");
            direccionDeEnvio.setPais("Perú");
        } else {
            direccionDeEnvio = direcciones.get(0);
        }

        BigDecimal total = carrito.stream()
                .map(ItemCarrito::getSubtotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Map<String, Object> response = new HashMap<>();
        response.put("usuario", usuario);
        response.put("direccion", direccionDeEnvio);
        response.put("carrito", carrito);
        response.put("total", total);
        
        return ResponseEntity.ok(response);
    }
}