<p align="center">
  <img src="public/logo.svg" alt="SAPI Logo" width="150" />
</p>

# Sistem Manajemen Qurban (SAPI)

Sistem Manajemen Qurban (SAPI) adalah aplikasi berbasis web yang dibangun untuk mempermudah panitia qurban dalam mengelola data mudhohi (pekurban), mustahiq (penerima), hewan qurban, laporan keuangan (RAB), hingga proses pendistribusian daging qurban.

## 🚀 Fitur Utama

- **Manajemen Mudhohi:** Pencatatan data donatur/pekurban beserta jenis hewan qurban (Mandiri/Patungan).
- **Manajemen Mustahiq:** Pendataan penerima hak daging qurban secara sistematis.
- **Manajemen Hewan Qurban:** Pemantauan dan pencatatan detail hewan qurban.
- **Modul Keuangan (RAB):** Sistem pencatatan, perencanaan, dan pelaporan anggaran biaya pelaksanaan.
- **Scanner QR Code Distribusi:** Fitur scan QR Code terintegrasi untuk verifikasi dan otomatisasi pengambilan/klaim daging qurban.
- **Manajemen Panitia & User Roles:** Pengaturan hak akses untuk admin, panitia, dan berbagai peran lainnya.
- **Dashboard & Pelaporan:** Ringkasan data qurban, statistik, serta cetak sertifikat elegan (Glassmorphism & Islamic aesthetics) untuk Mudhohi.

## 🛠️ Teknologi yang Digunakan

- **Backend:** Laravel 11 (PHP 8.2+)
- **Frontend:** React.js dengan Inertia.js
- **Styling:** Tailwind CSS
- **Database:** MySQL

## 📦 Kebutuhan Sistem

- PHP >= 8.2
- Composer
- Node.js & NPM
- MySQL Database

## ⚙️ Cara Instalasi

Ikuti langkah-langkah berikut untuk menjalankan proyek di komputer lokal (development environment):

1. **Clone Repositori:**
   ```bash
   git clone https://github.com/Dimas12121/sapi.git
   cd sapi
   ```

2. **Install Dependensi PHP & JavaScript:**
   ```bash
   composer install
   npm install
   ```

3. **Konfigurasi Environment:**
   Duplikat file `.env.example` menjadi `.env` lalu sesuaikan kredensial database Anda.
   ```bash
   cp .env.example .env
   ```

4. **Generate Application Key:**
   ```bash
   php artisan key:generate
   ```

5. **Jalankan Migrasi Database & Seeder:**
   ```bash
   php artisan migrate --seed
   ```

6. **Jalankan Server Lokal:**
   Buka 2 terminal terpisah dan jalankan masing-masing perintah berikut:
   ```bash
   php artisan serve
   ```
   ```bash
   npm run dev
   ```

7. **Akses Aplikasi:**
   Buka browser dan navigasikan ke `http://localhost:8000`.

## 📜 Lisensi

Aplikasi ini bersifat open-source. Silakan digunakan dan dikembangkan untuk keperluan kepanitiaan qurban di lingkungan Anda.
