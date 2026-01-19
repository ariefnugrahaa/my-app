import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '@auth0/auth0-angular';

@Component({
    selector: 'app-auth0-demo',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div style="padding: 20px;">
      <h2>Auth0 Implementation Demo</h2>

      <!-- Cek apakah user sudah login atau belum menggunakan isAuthenticated$ -->
      <div *ngIf="auth.isAuthenticated$ | async; else loggedOut">
        <h3>Welcome back!</h3>
        
        <!-- Menampilkan data user yang didapat dari Auth0 -->
        <!-- user$ berisi observable profil user -->
        <div *ngIf="auth.user$ | async as user" class="user-info">
          <img [src]="user.picture" alt="User picture" style="border-radius: 50%; width: 50px;">
          <p><strong>Name:</strong> {{ user.name }}</p>
          <p><strong>Email:</strong> {{ user.email }}</p>
          
          <button (click)="logout()">Log out</button>

          <h4>Full User Response (JSON):</h4>
          <pre style="background: #f4f4f4; padding: 10px; border-radius: 5px;">{{ user | json }}</pre>
        </div>
      </div>

      <ng-template #loggedOut>
        <p>You are not logged in.</p>
        <!-- Tombol login yang memanggil fungsi loginWithRedirect -->
        <button (click)="login()">Log in with Auth0</button>
      </ng-template>

      <div style="margin-top: 20px; border-top: 1px solid #ccc; padding-top: 10px;">
        <p><em>Check the browser console to see the full object logs.</em></p>
      </div>
    </div>
  `,
    styles: [`
    button {
      padding: 10px 15px;
      background-color: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 16px;
    }
    button:hover {
      background-color: #0056b3;
    }
    .user-info {
      margin-top: 20px;
    }
  `]
})
export class Auth0DemoComponent implements OnInit {

    // Inject AuthService dari @auth0/auth0-angular
    // Service ini menyediakan semua method dan observable yang dibutuhkan
    constructor(public auth: AuthService) { }

    ngOnInit(): void {
        // Kita subscribe ke user$ untuk melihat data apa saja yang didapat di console
        // Ini sesuai permintaan untuk melihat "dapatnya apa aja sih selain username"
        this.auth.user$.subscribe((user: any) => {
            if (user) {
                console.group('Auth0 User Profile Response');
                console.log('User Object:', user);
                console.log('Keys available:', Object.keys(user));
                console.groupEnd();
            }
        });

        // Kita juga bisa subscribe ke error jika ada masalah saat login
        this.auth.error$.subscribe((error: any) => {
            if (error) {
                console.error('Auth0 Error:', error);
            }
        });
    }

    // Fungsi untuk memicu proses login -> redirect ke halaman login Auth0
    login() {
        this.auth.loginWithRedirect();
    }

    // Fungsi untuk logout -> menghapus sesi dan redirect ke window.location.origin (halaman awal)
    logout() {
        this.auth.logout({
            logoutParams: {
                returnTo: window.location.origin
            }
        });
    }
}
