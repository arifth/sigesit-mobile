# Requirements Document

## Introduction

Dokumen ini mendefinisikan requirements untuk migrasi project Sigesit Mobile dari React Native CLI (bare workflow, RN 0.71.8) ke Expo ecosystem menggunakan Custom Development Client dan EAS Build. Migrasi dilakukan di branch baru tanpa mengubah fungsionalitas existing.

## Glossary

- **EAS**: Expo Application Services — layanan build dan update dari Expo
- **OTA**: Over-The-Air update — push JS bundle update tanpa install ulang APK
- **Dev Client**: Custom development client Expo yang mendukung native modules
- **Bare Workflow**: Pendekatan React Native CLI tradisional dengan native code management manual

## Requirements

### Requirement 1: Setup Branch dan Inisialisasi Expo

#### Acceptance Criteria

1.1 Given project berada di branch utama, When developer memulai migrasi, Then branch baru `feat/migrate-to-expo` dibuat dari branch utama dan semua perubahan dilakukan di branch tersebut.

1.2 Given branch baru sudah aktif, When `npx install-expo-modules@latest` dijalankan, Then Expo SDK ter-install dan `expo` package ada di `package.json` dependencies.

1.3 Given Expo ter-install, When project di-run, Then file `app.config.js` menjadi pusat konfigurasi menggantikan `app.json` dengan semua metadata app (name, slug, version, plugins, permissions).

1.4 Given `app.config.js` sudah dibuat, When build dijalankan, Then semua Expo plugin (expo-camera, expo-location, expo-image-picker, expo-font, expo-updates) terdaftar di field `plugins`.


### Requirement 2: Migrasi Environment Variables

#### Acceptance Criteria

2.1 Given project menggunakan `react-native-dotenv` dengan import `from '@env'`, When migrasi selesai, Then semua import `from '@env'` diganti dengan import dari `src/config/env.ts`.

2.2 Given `app.config.js` sudah dibuat, When `.env` file berisi `APP_ENV` dan `URL_SOCKET`, Then nilai tersebut tersedia di `Constants.expoConfig.extra` saat runtime.

2.3 Given `src/config/env.ts` sudah dibuat, When module di-import, Then `ENV.APP_ENV` dan `ENV.URL_SOCKET` mengembalikan nilai yang benar dari environment.

2.4 Given `babel.config.js` di-update, When build dijalankan, Then plugin `react-native-dotenv` dihapus dan diganti `babel-preset-expo`.

### Requirement 3: Migrasi Native Modules ke Expo Equivalents

#### Acceptance Criteria

3.1 Given screen menggunakan `react-native-camera` dan `react-native-qrcode-scanner`, When migrasi selesai, Then screen menggunakan `expo-camera` dengan `CameraView` dan `onBarcodeScanned` untuk QR scanning.

3.2 Given screen menggunakan `react-native-image-picker`, When migrasi selesai, Then screen menggunakan `expo-image-picker` dengan `launchImageLibraryAsync` dan `launchCameraAsync`.

3.3 Given screen menggunakan `react-native-geolocation-service` atau `@react-native-community/geolocation`, When migrasi selesai, Then screen menggunakan `expo-location` dengan `getCurrentPositionAsync` dan `watchPositionAsync`.

3.4 Given screen menggunakan `react-native-permissions` untuk request permission, When migrasi selesai, Then permission di-handle oleh masing-masing Expo module (useCameraPermissions, requestForegroundPermissionsAsync, dll).

3.5 Given semua migrasi module selesai, When dependency tree diperiksa, Then packages lama (react-native-camera, react-native-qrcode-scanner, react-native-image-picker, react-native-geolocation-service, @react-native-community/geolocation, react-native-permissions) tidak ada di dependency tree.

### Requirement 4: Migrasi Font Loading

#### Acceptance Criteria

4.1 Given font Poppins saat ini di-load dari `android/app/src/main/assets/fonts/`, When migrasi selesai, Then font di-load runtime via `expo-font` menggunakan `Font.loadAsync()`.

4.2 Given font belum selesai loading, When App pertama kali render, Then splash screen tetap ditampilkan (SplashScreen.preventAutoHideAsync) sampai font ready.

4.3 Given font sudah ter-load, When screen menggunakan `fontFamily: 'Poppins-Regular'` atau `'Poppins-SemiBold'`, Then font render dengan benar tanpa fallback ke system font.

4.4 Given font file dipindah ke `src/assets/fonts/`, When build dijalankan, Then semua font variant (Regular, SemiBold, Bold, Medium, Light) tersedia untuk digunakan.


### Requirement 5: Konfigurasi EAS Build

#### Acceptance Criteria

5.1 Given project sudah ter-setup Expo, When `eas.json` dibuat, Then ada 3 profil build: development (dev client, APK), preview (internal distribution, APK), dan production (app-bundle).

5.2 Given `eas.json` sudah dikonfigurasi, When `eas build --platform android --profile development` dijalankan, Then build berhasil menghasilkan APK yang installable di device.

5.3 Given profil production dikonfigurasi, When `eas build --platform android --profile production` dijalankan, Then build menghasilkan AAB (Android App Bundle) untuk Play Store.

5.4 Given `package.json` scripts di-update, When developer menjalankan `npm run build:dev`, Then EAS build development profile ter-trigger.

### Requirement 6: Setup OTA Updates (expo-updates)

#### Acceptance Criteria

6.1 Given `expo-updates` ter-install, When `app.config.js` dikonfigurasi, Then field `updates.url` mengarah ke Expo update server dengan project ID yang benar.

6.2 Given `runtimeVersion` policy di-set ke `appVersion`, When OTA update di-push, Then hanya client dengan versi app yang matching yang menerima update.

6.3 Given app sudah di-build dan ter-install, When `eas update --branch production` dijalankan, Then client menerima JS bundle baru tanpa perlu install ulang APK.

6.4 Given ada OTA update baru, When user membuka app, Then app otomatis check dan apply update pada next launch.

### Requirement 7: Kompatibilitas State Management dan Navigation

#### Acceptance Criteria

7.1 Given Redux store menggunakan `configureStore` dengan RTK Query dan legacy reducers, When migrasi selesai, Then store configuration tidak berubah dan semua slice/reducer tetap berfungsi.

7.2 Given RTK Query service menggunakan `fetchBaseQuery` dengan `APP_ENV`, When env var di-migrate, Then API calls tetap berfungsi dengan base URL dari `ENV.APP_ENV`.

7.3 Given navigation menggunakan `@react-navigation/native` + `native-stack`, When migrasi selesai, Then semua routes dan navigasi antar screen tetap berfungsi identik.

7.4 Given socket.io-client digunakan untuk live tracking, When migrasi selesai, Then koneksi socket ke `URL_SOCKET` tetap berfungsi dan emit/receive events tidak terganggu.

### Requirement 8: Upgrade React Native dan Dependencies

#### Acceptance Criteria

8.1 Given project saat ini di React Native 0.71.8, When migrasi selesai, Then React Native di-upgrade ke versi yang kompatibel dengan Expo SDK 51 (RN 0.74.x).

8.2 Given TypeScript saat ini versi 4.8.4, When migrasi selesai, Then TypeScript di-upgrade ke ~5.3.x sesuai requirement Expo SDK 51.

8.3 Given `react-native-reanimated` versi ^3.1.0, When migrasi selesai, Then package di-upgrade ke versi kompatibel Expo SDK 51 (~3.10.x) dan plugin tetap di posisi terakhir di babel.config.js.

8.4 Given packages pendukung (screens, safe-area-context, gesture-handler), When migrasi selesai, Then semua di-upgrade ke versi yang kompatibel dengan Expo SDK 51.

### Requirement 9: Tidak Ada Feature Regression

#### Acceptance Criteria

9.1 Given fitur login dan auth flow (OTP verification), When migrasi selesai, Then login, register, dan verifikasi OTP berfungsi identik — token tersimpan di AsyncStorage.

9.2 Given fitur checkin/checkout berbasis GPS, When migrasi selesai, Then geolocation dan geocoding berfungsi identik menggunakan `expo-location`.

9.3 Given fitur scan QR code untuk tambah mesin, When migrasi selesai, Then QR scanning berfungsi identik menggunakan `expo-camera`.

9.4 Given fitur upload foto (bukti transfer, profil), When migrasi selesai, Then image picking dari gallery dan kamera berfungsi identik menggunakan `expo-image-picker`.

9.5 Given fitur live tracking teknisi, When migrasi selesai, Then socket connection dan location emit berfungsi identik.

9.6 Given fitur maps (task detail, directions), When migrasi selesai, Then `react-native-maps` berfungsi identik tanpa perubahan.
