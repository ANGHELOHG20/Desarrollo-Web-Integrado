package utp.edu.pe.TuLibroOnline.serviceimpl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import utp.edu.pe.TuLibroOnline.entity.Rol;
import utp.edu.pe.TuLibroOnline.entity.Usuario;
import utp.edu.pe.TuLibroOnline.repository.RolRepository;
import utp.edu.pe.TuLibroOnline.repository.UsuarioRepository;
import utp.edu.pe.TuLibroOnline.service.UsuarioService;

@Service
public class UsuarioServiceImpl implements UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private RolRepository rolRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public Usuario registrarNuevoUsuario(Usuario usuario) throws Exception {
        // 1. Verificar si el email ya existe en la base de datos
        if (usuarioRepository.findByEmail(usuario.getEmail()).isPresent()) {
            throw new Exception("El correo electrónico ya está en uso.");
        }

        // 2. Encriptar la contraseña antes de guardarla
        usuario.setPassword(passwordEncoder.encode(usuario.getPassword()));

        // 3. Asignar el rol por defecto "CLIENTE" (ID = 1)
        Rol rolCliente = rolRepository.findById(1)
                .orElseThrow(() -> new RuntimeException("Error: El rol 'CLIENTE' no se encuentra en la base de datos."));
        usuario.setRol(rolCliente);

        // 4. Guardar el nuevo usuario en la base de datos
        return usuarioRepository.save(usuario);
    }
}

