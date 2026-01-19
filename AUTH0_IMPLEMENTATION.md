# Auth0 Implementation Guide

Dokumen ini menjelaskan perubahan yang dilakukan untuk mengimplementasikan Auth0 pada project ini dan cara mencobanya.

## 1. Perubahan Code

Berikut adalah file-file yang telah dimodifikasi atau ditambahkan:

### A. New Component: `src/app/auth0-demo/auth0-demo.component.ts`
Kami membuat komponen baru khusus untuk mendemonstrasikan fitur login, logout, dan menampilkan data user.
- **Fungsi**: 
  - `login()`: Mengarahkan user ke halaman login Auth0.
  - `logout()`: Menghapus sesi login.
  - `user$`: Observable yang berisi data profil user.
- **Console Log**: Kami menambahkan logic di `ngOnInit` untuk mencetak full object response dari Auth0 ke browser console agar Anda bisa melihat data apa saja yang didapat (selain username).

### B. Configuration: `src/app/app.config.ts`
Kami menambahkan `provideAuth0` ke dalam `ApplicationConfig`.
- **PENTING**: Anda harus mengupdate bagian ini dengan credentials Auth0 Anda sendiri.

```typescript
provideAuth0({
  domain: 'YOUR_AUTH0_DOMAIN',   // Ganti dengan Domain Auth0 Anda
  clientId: 'YOUR_AUTH0_CLIENT_ID', // Ganti dengan Client ID Auth0 Anda
  authorizationParams: {
    redirect_uri: typeof window !== 'undefined' ? window.location.origin : 'http://localhost:4200'
  }
})
```

### C. Routing: `src/app/app.routes.ts`
Route baru telah ditambahkan untuk mengakses halaman demo.
- **Path**: `/auth0-demo`
- **Component**: `Auth0DemoComponent`

## 2. Cara Mencoba (Testing)

Ikuti langkah-langkah berikut untuk menjalankan dan melihat hasilnya:

1.  **Setup Credentials**:
    - Buka file `src/app/app.config.ts`.
    - Ganti `'YOUR_AUTH0_DOMAIN'` dan `'YOUR_AUTH0_CLIENT_ID'` dengan nilai asli dari Dashboard Auth0 Anda.

### Cara Mendapatkan Domain & Client ID:
1. **Login ke Auth0 Dashboard**: Buka [manage.auth0.com](https://manage.auth0.com/).
2. **Applications**: Di menu kiri, klik **Applications** > **Applications**.
3. **Create Application**:
   - Klik **Create Application**.
   - Beri nama (misal: "Angular App").
   - Pilih **Single Page Web Applications**.
   - Klik **Create**.
4. **Settings**:
   - Anda akan masuk ke tab **Settings**.
   - Di sini Anda akan melihat **Domain** dan **Client ID**. Salin kedua nilai ini ke `src/app/app.config.ts`.
5. **Konfigurasi URL (PENTING)**:
   - Scroll ke bawah di tab Settings yang sama.
   - Isi **Allowed Callback URLs** dengan: `http://localhost:4200`
   - Isi **Allowed Logout URLs** dengan: `http://localhost:4200`
   - Isi **Allowed Web Origins** dengan: `http://localhost:4200`
   - Klik **Save Changes** di bagian paling bawah.

2.  **Jalankan Aplikasi**:
    - Buka terminal dan jalankan:
      ```bash
      npm start
      ```

3.  **Buka Halaman Demo**:
    - Buka browser dan navigasi ke: [http://localhost:4200/auth0-demo](http://localhost:4200/auth0-demo)

4.  **Login**:
    - Klik tombol **"Log in with Auth0"**.
    - Anda akan diarahkan ke halaman login Auth0. Masuk dengan akun user Anda.

5.  **Cek Hasil**:
    - Setelah berhasil login, Anda akan kembali ke halaman demo.
    - Halaman akan menampilkan Nama dan Email.
    - **Lihat Console**: Tekan `F12` (Developer Tools) dan buka tab **Console**. Cari grup log bernama **"Auth0 User Profile Response"**. Di sana Anda bisa melihat seluruh objek JSON yang dikembalikan oleh Auth0 (misalnya: `sub`, `picture`, `email_verified`, `updated_at`, dll).
