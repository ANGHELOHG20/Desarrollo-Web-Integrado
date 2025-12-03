package utp.edu.pe.TuLibroOnline.entity;

import jakarta.persistence.*;
import utp.edu.pe.TuLibroOnline.entity.state.*;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

@Entity
@Table(name = "pedidos")
public class Pedido {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_pedido")
    private Integer id;

    @ManyToOne
    @JoinColumn(name = "id_usuario")
    private Usuario usuario;

    @ManyToOne
    @JoinColumn(name = "id_direccion_envio")
    private Direccion direccionEnvio;

    @Column(name = "fecha_pedido")
    private Date fechaPedido;

    @Column(name = "estado_pedido")
    private String estadoPedido; // Este campo se persiste en la BD

    @Column(name = "total")
    private BigDecimal total;

    @OneToMany(mappedBy = "pedido")
    private List<DetallePedido> detalles;

    @Transient // Indica a JPA que no persista este campo
    private EstadoPedido estado; // Objeto que maneja el comportamiento del estado

    // --- MÉTODOS DEL PATRÓN STATE ---

    /**
     * Se ejecuta después de que la entidad es cargada desde la BD.
     * Convierte el String del estado a un objeto EstadoPedido.
     */
    @PostLoad
    void inicializarEstado() {
        switch (this.estadoPedido) {
            case "ENVIADO":
                this.estado = new EnviadoState();
                break;
            case "ENTREGADO":
                this.estado = new EntregadoState();
                break;
            case "CANCELADO":
                this.estado = new CanceladoState();
                break;
            default: // Por defecto, o si es "PROCESANDO"
                this.estado = new ProcesandoState();
                break;
        }
    }

    /**
     * Delega la acción de avanzar al objeto de estado actual.
     */
    public void avanzarPedido() {
        this.estado.avanzar(this);
    }

    /**
     * Delega la acción de cancelar al objeto de estado actual.
     */
    public void cancelarPedido() {
        this.estado.cancelar(this);
    }

    /**
     * Este método es llamado por las clases de estado para cambiar el estado interno del pedido.
     * Actualiza tanto el objeto de estado como el String para persistencia.
     */
    public void setEstadoInterno(EstadoPedido nuevoEstado) {
        this.estado = nuevoEstado;
        this.estadoPedido = nuevoEstado.getNombreEstado();
    }

    // --- CONSTRUCTORES, GETTERS Y SETTERS ---
    public Pedido() {
    }

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public Usuario getUsuario() { return usuario; }
    public void setUsuario(Usuario usuario) { this.usuario = usuario; }
    public Direccion getDireccionEnvio() { return direccionEnvio; }
    public void setDireccionEnvio(Direccion direccionEnvio) { this.direccionEnvio = direccionEnvio; }
    public Date getFechaPedido() { return fechaPedido; }
    public void setFechaPedido(Date fechaPedido) { this.fechaPedido = fechaPedido; }
    public String getEstadoPedido() { return estadoPedido; }
    public void setEstadoPedido(String estadoPedido) { this.estadoPedido = estadoPedido; }
    public BigDecimal getTotal() { return total; }
    public void setTotal(BigDecimal total) { this.total = total; }
    public List<DetallePedido> getDetalles() { return detalles; }
    public void setDetalles(List<DetallePedido> detalles) { this.detalles = detalles; }

    // Getter para el objeto de estado transitorio
    public EstadoPedido getEstado() {
        return estado;
    }
}