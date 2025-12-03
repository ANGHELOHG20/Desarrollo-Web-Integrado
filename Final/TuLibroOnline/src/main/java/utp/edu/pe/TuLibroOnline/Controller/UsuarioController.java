package utp.edu.pe.TuLibroOnline.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import utp.edu.pe.TuLibroOnline.entity.Usuario;
import utp.edu.pe.TuLibroOnline.repository.UsuarioRepository;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/usuario")
@CrossOrigin(origins = "http://localhost:4200")
public class UsuarioController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    // Obtener perfil del usuario autenticado
    @GetMapping("/perfil")
    public ResponseEntity<?> obtenerPerfil(@AuthenticationPrincipal Usuario usuario) {
        return ResponseEntity.ok(usuario);
    }

    // Actualizar perfil del usuario
    @PutMapping("/perfil/actualizar")
    public ResponseEntity<?> actualizarPerfil(@RequestBody Usuario usuarioActualizado, 
                                              @AuthenticationPrincipal Usuario usuarioSesion) {
        Usuario usuarioDB = usuarioRepository.findById(usuarioSesion.getId()).orElse(null);
        
        if (usuarioDB != null) {
            usuarioDB.setTelefono(usuarioActualizado.getTelefono());
            usuarioDB.setDireccion(usuarioActualizado.getDireccion());
            usuarioRepository.save(usuarioDB);
            
            Map<String, Object> response = new HashMap<>();
            response.put("mensaje", "Perfil actualizado exitosamente");
            response.put("usuario", usuarioDB);
            return ResponseEntity.ok(response);
        }
        
        Map<String, String> error = new HashMap<>();
        error.put("error", "Usuario no encontrado");
        return ResponseEntity.badRequest().body(error);
    }
}
