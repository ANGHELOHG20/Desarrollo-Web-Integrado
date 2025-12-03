import { Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login/login.component';
import { RegistroComponent } from './components/auth/registro/registro.component';
import { HomeComponent } from './components/tienda/home/home.component';
import { DashboardComponent } from './components/admin/dashboard/dashboard.component';
import { LibrosComponent } from './components/admin/libros/libros.component';
import { PedidosComponent } from './components/admin/pedidos/pedidos.component';
import { CarritoComponent } from './components/tienda/carrito/carrito.component';
import { CatalogoComponent } from './components/tienda/catalogo/catalogo.component';
import { ConfirmacionComponent } from './components/tienda/confirmacion/confirmacion.component';
import { UserProfileComponent } from './components/shared/user-profile/user-profile.component'; // NUEVA IMPORTACIÓN

// Importar los Guards
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';
import { guestGuard } from './guards/guest.guard';

export const routes: Routes = [
  // RUTAS PÚBLICAS (Sin protección)
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'catalogo',
    component: CatalogoComponent
  },

  // RUTAS SOLO PARA NO AUTENTICADOS (guestGuard)
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [guestGuard]  // Solo si NO está autenticado
  },
  {
    path: 'registro',
    component: RegistroComponent,
    canActivate: [guestGuard]  // Solo si NO está autenticado
  },

  // RUTAS PROTEGIDAS POR AUTENTICACIÓN (authGuard)
  {
    path: 'carrito',
    component: CarritoComponent,
    canActivate: [authGuard]  // Requiere estar autenticado
  },
  {
    path: 'confirmacion',
    component: ConfirmacionComponent,
    canActivate: [authGuard]  // Requiere estar autenticado
  },
  { // NUEVA RUTA PARA PERFIL DE USUARIO
    path: 'perfil',
    component: UserProfileComponent,
    canActivate: [authGuard] // Requiere estar autenticado
  },


  // RUTAS DE ADMINISTRACIÓN (adminGuard)
  { 
    path: 'dashboard', 
    component: DashboardComponent,
    canActivate: [adminGuard]  // Requiere rol ADMINISTRADOR
  },
  { 
    path: 'libros', 
    component: LibrosComponent,
    canActivate: [adminGuard]  // Requiere rol ADMINISTRADOR
  },
  { 
    path: 'pedidos', 
    component: PedidosComponent,
    canActivate: [adminGuard]  // Requiere rol ADMINISTRADOR
  },

  // RUTA WILDCARD - Página no encontrada
  { 
    path: '**', 
    redirectTo: '' 
  }
];