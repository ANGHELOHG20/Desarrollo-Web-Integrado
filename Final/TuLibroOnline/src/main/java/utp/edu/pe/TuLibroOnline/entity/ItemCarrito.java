package utp.edu.pe.TuLibroOnline.entity;

import java.math.BigDecimal;

public class ItemCarrito {
    private Libro libro;
    private int cantidad;

    public ItemCarrito() {
    }

    public ItemCarrito(Libro libro, int cantidad) {
        this.libro = libro;
        this.cantidad = cantidad;
    }

    public Libro getLibro() {
        return libro;
    }

    public void setLibro(Libro libro) {
        this.libro = libro;
    }

    public int getCantidad() {
        return cantidad;
    }

    public void setCantidad(int cantidad) {
        this.cantidad = cantidad;
    }

    public BigDecimal getSubtotal() {
        // Calcula el subtotal multiplicando el precio del libro por la cantidad
        return libro.getPrecio().multiply(BigDecimal.valueOf(cantidad));
    }
}