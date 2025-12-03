import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { CarritoService } from '../../../services/carrito.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isAuthenticated: boolean = false;
  isAdmin: boolean = false;
  userName: string = '';
  cartItemCount: number = 0;

  constructor(
    private router: Router,
    private authService: AuthService,
    private carritoService: CarritoService
  ) {}

  ngOnInit(): void {
    this.checkAuthentication();
    this.loadCartCount();
  }

  checkAuthentication(): void {
    this.isAuthenticated = this.authService.isAuthenticated();
    
    if (this.isAuthenticated) {
      const user = this.authService.currentUserValue;
      if (user) { // Añadir esta verificación de null
        this.userName = user.nombre;
        this.isAdmin = this.authService.isAdmin();
      }
    }
  }

  loadCartCount(): void {
    this.carritoService.carrito$.subscribe({
      next: (carrito) => {
        this.cartItemCount = this.carritoService.getCantidadTotal();
      }
    });
  }

  onLogout(): void {
    this.authService.logout();
    this.isAuthenticated = false;
    this.isAdmin = false;
    this.userName = '';
    this.cartItemCount = 0;
    
    this.router.navigate(['/login'], { 
      state: { logout: true } 
    });
  }
}