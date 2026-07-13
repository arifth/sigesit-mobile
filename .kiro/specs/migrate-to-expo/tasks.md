# Implementation Plan: Migrasi ke Expo

## Overview

Plan implementasi migrasi Sigesit Mobile dari React Native CLI ke Expo ecosystem. Dibagi dalam 10 task berurutan, dari setup awal hingga verifikasi end-to-end.

## Tasks

- [x] 1. Setup Branch dan Inisialisasi Expo Core
  - [x] 1.1 Buat branch baru `feat/migrate-to-expo` dari branch utama
  - [x] 1.2 Jalankan `npx install-expo-modules@latest` untuk install Expo SDK
  - [x] 1.3 Buat file `app.config.js` dengan konfigurasi lengkap (name, slug, version, plugins, permissions, extra)
  - [x] 1.4 Hapus atau konversi `app.json` ke format minimal
  - [x] 1.5 Install `expo-dev-client` untuk custom development client
  - [x] 1.6 Buat file `eas.json` dengan profil development, preview, dan production
- [x] 2. Migrasi Babel dan Environment Variables
  - [x] 2.1 Update `babel.config.js`: ganti preset ke `babel-preset-expo`, hapus plugin `react-native-dotenv`, tambah `react-native-reanimated/plugin` di posisi terakhir
  - [x] 2.2 Install package `dotenv` (devDependency) untuk load .env di app.config.js
  - [x] 2.3 Buat file `src/config/env.ts` sebagai centralized environment access via expo-constants
  - [x] 2.4 Update `src/store/service/index.ts`: ganti import `@env` dengan import dari `src/config/env`
  - [x] 2.5 Update `src/navigation/index.js`: ganti import `@env` dengan import dari `src/config/env`
  - [x] 2.6 Cari dan replace semua import `from '@env'` di seluruh codebase
  - [x] 2.7 Uninstall `react-native-dotenv` dari devDependencies
- [x] 3. Migrasi Font Loading
  - [x] 3.1 Pindahkan file font Poppins dari `android/app/src/main/assets/fonts/` ke `src/assets/fonts/`
  - [x] 3.2 Install `expo-font` dan `expo-splash-screen`
  - [x] 3.3 Buat hook `src/hooks/useCachedResources.ts` untuk load font via Font.loadAsync dan manage splash screen
  - [x] 3.4 Update `App.tsx`: integrasikan useCachedResources hook, tampilkan null sampai font ready
  - [x] 3.5 Verifikasi font rendering di screen yang menggunakan Poppins-Regular dan Poppins-SemiBold
- [x] 4. Migrasi Camera dan QR Scanner
  - [x] 4.1 Install `expo-camera`
  - [x] 4.2 Uninstall `react-native-camera` dan `react-native-qrcode-scanner`
  - [x] 4.3 Refactor screen QR Scanner: ganti QRCodeScanner dengan CameraView + onBarcodeScanned
  - [x] 4.4 Implementasi permission handling menggunakan useCameraPermissions hook
  - [x] 4.5 Pertahankan `react-native-qrcode-svg` untuk generate QR (tidak perlu migrasi)
  - [x] 4.6 Verifikasi QR scan callback mengembalikan data format yang sama
- [x] 5. Migrasi Image Picker
  - [x] 5.1 Install `expo-image-picker`
  - [x] 5.2 Uninstall `react-native-image-picker`
  - [x] 5.3 Refactor screen Upload Bukti Transfer: ganti ke expo-image-picker API
  - [x] 5.4 Refactor screen Edit Profile (upload foto): ganti ke expo-image-picker API
  - [x] 5.5 Pastikan URI yang direturn kompatibel dengan FormData upload
  - [x] 5.6 Implementasi permission request camera via requestCameraPermissionsAsync
- [x] 6. Migrasi Geolocation
  - [x] 6.1 Install `expo-location`
  - [x] 6.2 Uninstall `react-native-geolocation-service` dan `@react-native-community/geolocation`
  - [x] 6.3 Refactor screen Checkin/Checkout: ganti ke Location.getCurrentPositionAsync
  - [x] 6.4 Refactor live tracking: ganti watchPosition ke Location.watchPositionAsync
  - [x] 6.5 Implementasi requestForegroundPermissionsAsync di semua screen lokasi
  - [x] 6.6 Verifikasi format koordinat (latitude, longitude) identik dengan sebelumnya
- [x] 7. Hapus react-native-permissions dan Cleanup
  - [x] 7.1 Uninstall `react-native-permissions`
  - [x] 7.2 Hapus semua import dari react-native-permissions di codebase
  - [x] 7.3 Ganti semua check/request permission calls dengan built-in Expo module permissions
  - [x] 7.4 Hapus konfigurasi permissions dari Podfile dan gradle jika ada custom setup
- [x] 8. Upgrade React Native dan Dependencies
  - [x] 8.1 Upgrade `react-native` dari 0.71.8 ke 0.74.x (Expo SDK 51 compatible)
  - [x] 8.2 Upgrade `typescript` dari 4.8.4 ke ~5.3.x
  - [x] 8.3 Upgrade `react-native-reanimated` ke ~3.10.x
  - [x] 8.4 Upgrade `react-native-gesture-handler` ke ~2.16.x
  - [x] 8.5 Upgrade `react-native-screens` ke ~3.31.x
  - [x] 8.6 Upgrade `react-native-safe-area-context` ke ~4.10.x
  - [x] 8.7 Upgrade `@react-navigation/native` dan `native-stack` ke versi kompatibel
  - [x] 8.8 Resolve semua TypeScript errors setelah upgrade
  - [x] 8.9 Hapus `metro-react-native-babel-preset` dari devDependencies
- [ ] 9. Konfigurasi EAS Build dan OTA Updates
  - [x] 9.1 Install `expo-updates`
  - [x] 9.2 Konfigurasi `updates` dan `runtimeVersion` di app.config.js
  - [x] 9.3 Update `package.json` scripts: start, build:dev, build:preview, build:prod, update
  - [ ] 9.4 Jalankan `eas build --platform android --profile development` dan verifikasi berhasil
  - [ ] 9.5 Install dev client APK di device dan verifikasi app berjalan
  - [ ] 9.6 Test OTA update: push via `eas update` dan verifikasi client menerima
- [ ] 10. Verifikasi End-to-End dan Cleanup
  - [ ] 10.1 Verifikasi login flow (login, OTP, redirect berdasarkan role)
  - [ ] 10.2 Verifikasi Beranda Teknisi (dashboard, menu navigation)
  - [ ] 10.3 Verifikasi Task flow (list, detail, maps, start, checkout)
  - [ ] 10.4 Verifikasi Checkin/Checkout (GPS location, geocoding, submit)
  - [ ] 10.5 Verifikasi Scan QR (kamera, scan, callback data)
  - [ ] 10.6 Verifikasi Upload Foto (gallery/camera, preview, upload)
  - [ ] 10.7 Verifikasi Live Tracking (socket connect, emit location)
  - [ ] 10.8 Verifikasi Client screens (Beranda, List Mesin, Perbaikan, Penilaian)
  - [ ] 10.9 Cleanup: hapus file native fonts yang tidak dipakai
  - [ ] 10.10 Update README.md dengan instruksi development baru (Expo CLI, EAS build)
  - [ ] 10.11 Update `.gitignore` untuk file Expo (.expo/, dist/, dll)

## Task Dependency Graph

```json
{
  "waves": [
    { "tasks": ["1"] },
    { "tasks": ["2", "8"] },
    { "tasks": ["3", "4", "5", "6"] },
    { "tasks": ["7"] },
    { "tasks": ["9"] },
    { "tasks": ["10"] }
  ]
}
```

## Notes

- Task 8 (Upgrade RN) bisa dikerjakan paralel dengan Task 3-7, tapi harus selesai sebelum Task 9.
- Task 10 adalah verifikasi manual di device fisik — perlu dev client APK ter-install.
- Jika ada breaking change dari upgrade RN 0.71→0.74, resolve di Task 8.8 sebelum lanjut.
