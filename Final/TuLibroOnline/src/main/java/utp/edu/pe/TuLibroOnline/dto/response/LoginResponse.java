package utp.edu.pe.TuLibroOnline.dto.response;

import utp.edu.pe.TuLibroOnline.entity.Usuario;

public class LoginResponse {
    private String mensaje;
    private Usuario usuario;
    private String token; // Para cuando implementes JWT

    // Constructor
    public LoginResponse() {}

    public LoginResponse(String mensaje, Usuario usuario) {
        this.mensaje = mensaje;
        this.usuario = usuario;
    }

    public LoginResponse(String mensaje, Usuario usuario, String token) {
        this.mensaje = mensaje;
        this.usuario = usuario;
        this.token = token;
    }

    // Getters y Setters
    public String getMensaje() { return mensaje; }
    public void setMensaje(String mensaje) { this.mensaje = mensaje; }
    public Usuario getUsuario() { return usuario; }
    public void setUsuario(Usuario usuario) { this.usuario = usuario; }
    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
}