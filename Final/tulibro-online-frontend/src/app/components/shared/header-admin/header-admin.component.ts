import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-header-admin',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header-admin.component.html',
  styleUrls: ['./header-admin.component.css']
})
export class HeaderAdminComponent implements OnInit {
  isAuthenticated: boolean = false;
  userName: string = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.checkAuthentication();
  }

  checkAuthentication(): void {
    const user = localStorage.getItem('currentUser');
    if (user) {
      const userData = JSON.parse(user);
      this.isAuthenticated = true;
      this.userName = userData.nombre;
    }
  }

  onLogout(): void {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('cart');
    
    this.isAuthenticated = false;
    this.userName = '';
    
    this.router.navigate(['/login'], { 
      state: { logout: true } 
    });
  }
}