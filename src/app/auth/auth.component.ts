import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css',
})
export class AuthComponent {
  username = '';
  password = '';
  isError = false;

  private router = inject(Router);
  private authService = inject(AuthService);

  onLogin() {
    const request = { username: this.username, password: this.password };

    this.authService.login(request).subscribe({
      next: (response) => {
        if (response.statusCode === 200) {
          console.log('Login Berhasil!', response);
          this.isError = false;
          this.router.navigate(['/home']);
        } else {
          console.log('Login Gagal', response);
          this.isError = true;
        }
      },
      error: (err) => {
        console.error('Login Exception', err);
        this.isError = true;
      },
    });
  }
}
