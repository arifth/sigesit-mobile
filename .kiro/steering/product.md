# Product Overview

**Sigesit Mobile** adalah aplikasi mobile berbasis React Native untuk manajemen field service technician (teknisi) dan customer.

## Kegunaan

Aplikasi ini memiliki 2 role utama:

### Teknisi (Field Service)
- **Login & Auth** — Login dengan userId + password, verifikasi OTP
- **Beranda** — Dashboard dengan greeting, profil, dan menu utama (Task, Absensi, Performance, Profile)
- **Task Management** — Melihat list tugas, detail task, start/checkin/checkout task
- **Absensi (Check-in/Check-out)** — Absen berbasis GPS dengan geolocation + geocoding
- **Performance** — Lihat performa kerja
- **Live Tracking** — Emit lokasi via Socket.IO untuk tracking real-time

### Customer (Client)
- **Beranda Customer** — Dashboard khusus customer
- **List Mesin** — Daftar mesin yang dimiliki, history mesin
- **Scan Add Mesin** — Tambah mesin via QR code scanner
- **List Perbaikan** — Daftar perbaikan, tambah perbaikan, detail, tracking status
- **Penilaian** — Rating/review untuk teknisi
- **Bukti Transfer** — Upload bukti pembayaran
- **Barcode** — Generate/scan barcode
- **Profile** — Edit profil customer

## Target User

- Teknisi lapangan (field service engineers) yang mengerjakan tugas servis mesin
- Customer/klien yang memiliki mesin dan butuh jasa perbaikan

## Integrasi

- **REST API Backend** — Base URL dari env `APP_ENV`, auth via Bearer token
- **Socket.IO** — Live tracking lokasi teknisi (`URL_SOCKET` env)
- **Google Maps / Geocoding** — Geolocation dan reverse geocoding untuk absensi
- **Camera / QR Scanner** — Untuk scan barcode mesin
- **Image Picker** — Upload foto (profil, bukti transfer, laporan)
