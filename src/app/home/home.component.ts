import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';

import { LoginResponseData } from '../models/auth.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  private router = inject(Router);
  private authService = inject(AuthService);
  currentUser: LoginResponseData | null = null;

  ngOnInit() {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/auth']);
    } else {
      this.currentUser = this.authService.getUser();
    }
  }

  get isSuperAdmin(): boolean {
    // Check if roles array contains 'ROLE_SUPERADMIN'
    return this.currentUser?.roles?.some(r => r.toUpperCase() === 'ROLE_SUPERADMIN') ?? false;
  }


  onLogout() {
    this.authService.logout();
    this.router.navigate(['/auth']);
  }
}
