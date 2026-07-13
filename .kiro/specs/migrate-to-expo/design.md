# Design Document: Migrasi ke Expo (migrate-to-expo)

## Overview

Migrasi project Sigesit Mobile dari React Native CLI (bare workflow, RN 0.71.8) ke Expo ecosystem menggunakan Custom Development Client dan EAS Build. Migrasi ini mencakup upgrade React Native ke versi yang kompatibel dengan Expo SDK 51, penggantian native module deprecated dengan ekuivalen Expo, konfigurasi EAS Build untuk CI/CD, serta setup `expo-updates` untuk OTA update.

Tujuan utama adalah memanfaatkan ekosistem Expo yang lebih modern (managed native modules, EAS Build, OTA updates) tanpa kehilangan fungsionalitas existing. Semua state management (Redux Toolkit, RTK Query), navigasi, dan fitur bisnis harus tetap berfungsi identik setelah migrasi.

Migrasi dilakukan di branch baru `feat/migrate-to-expo` untuk memastikan branch utama tetap stabil selama proses transisi.

## Architecture

### Arsitektur Sebelum Migrasi (React Native CLI)

```mermaid
graph TD
    subgraph "React Native CLI (Bare)"
        A[Metro Bundler] --> B[index.js]
        B --> C[App.tsx]
        C --> D[Redux Store]
        C --> E[React Navigation]
        E --> F[Screens/Pages]
        F --> G[Native Modules - Manual Link]
        G --> H[react-native-camera]
        G --> I[react-native-geolocation-service]
        G --> J[react-native-image-picker]
        G --> K[react-native-permissions]
        L[react-native-dotenv] --> M[.env via babel]
        N[Android Gradle Build] --> O[APK/AAB]
    end
```


### Arsitektur Setelah Migrasi (Expo Custom Dev Client)

```mermaid
graph TD
    subgraph "Expo Custom Dev Client"
        A2[Expo CLI / Metro] --> B2[index.js]
        B2 --> C2[App.tsx]
        C2 --> D2[Redux Store - Unchanged]
        C2 --> E2[React Navigation - Unchanged]
        E2 --> F2[Screens/Pages]
        F2 --> G2[Expo Modules - Auto Config]
        G2 --> H2[expo-camera]
        G2 --> I2[expo-location]
        G2 --> J2[expo-image-picker]
        G2 --> K2[Built-in Permissions]
        L2[expo-constants] --> M2[app.config.js]
        N2[EAS Build] --> O2[APK/AAB + OTA]
        P2[expo-updates] --> Q2[OTA Push Updates]
    end
```

## Sequence Diagram: Alur Migrasi

```mermaid
sequenceDiagram
    participant Dev as Developer
    participant Git as Git Branch
    participant Proj as Project
    participant Expo as Expo CLI
    participant EAS as EAS Build

    Dev->>Git: git checkout -b feat/migrate-to-expo
    Dev->>Proj: npx install-expo-modules@latest
    Dev->>Proj: Hapus native modules lama
    Dev->>Proj: Install expo-camera, expo-location, etc.
    Dev->>Proj: Update app.config.js (env vars)
    Dev->>Proj: Update babel.config.js
    Dev->>Proj: Migrasi font loading ke expo-font
    Dev->>Proj: Update import di semua screen
    Dev->>Expo: npx expo start --dev-client
    Dev->>EAS: eas build --platform android
    EAS-->>Dev: Build artifact (APK/AAB)
    Dev->>EAS: eas update (OTA)
    EAS-->>Dev: OTA update published
```


## Components and Interfaces

### Component 1: Konfigurasi Expo (app.config.js)

**Purpose**: Menggantikan `app.json` + `react-native-dotenv` sebagai pusat konfigurasi aplikasi.

```typescript
// app.config.js
import 'dotenv/config';

export default {
  name: 'sigesit',
  slug: 'sigesit',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './src/assets/images/icon.png',
  scheme: 'sigesit',
  userInterfaceStyle: 'light',
  splash: {
    image: './src/assets/images/splash.png',
    resizeMode: 'contain',
    backgroundColor: '#ffffff',
  },
  updates: {
    fallbackToCacheTimeout: 0,
    url: 'https://u.expo.dev/[PROJECT_ID]',
  },
  runtimeVersion: {
    policy: 'appVersion',
  },
  assetBundlePatterns: ['**/*'],
  ios: {
    supportsTablet: false,
    bundleIdentifier: 'com.sigesit',
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './src/assets/images/adaptive-icon.png',
      backgroundColor: '#ffffff',
    },
    package: 'com.sigesit',
    permissions: [
      'CAMERA',
      'ACCESS_FINE_LOCATION',
      'ACCESS_COARSE_LOCATION',
      'READ_EXTERNAL_STORAGE',
    ],
  },
  plugins: [
    'expo-camera',
    'expo-location',
    'expo-image-picker',
    'expo-font',
    'expo-updates',
  ],
  extra: {
    APP_ENV: process.env.APP_ENV,
    URL_SOCKET: process.env.URL_SOCKET,
    eas: {
      projectId: 'YOUR_EAS_PROJECT_ID',
    },
  },
};
```


### Component 2: Environment Variables Helper

**Purpose**: Menggantikan `import { APP_ENV } from '@env'` dengan akses via `expo-constants`.

```typescript
// src/config/env.ts
import Constants from 'expo-constants';

interface EnvConfig {
  APP_ENV: string;
  URL_SOCKET: string;
}

const getEnvVars = (): EnvConfig => {
  const extra = Constants.expoConfig?.extra;
  return {
    APP_ENV: extra?.APP_ENV ?? '',
    URL_SOCKET: extra?.URL_SOCKET ?? '',
  };
};

export const ENV = getEnvVars();
```

**Responsibilities**:
- Menyediakan akses type-safe ke environment variables
- Backward-compatible interface (constant import)
- Centralized env access point

### Component 3: Font Loading (expo-font)

**Purpose**: Menggantikan font loading dari `android/app/src/main/assets/fonts/` ke `expo-font` runtime loading.

```typescript
// src/hooks/useCachedResources.ts
import * as Font from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';

SplashScreen.preventAutoHideAsync();

export function useCachedResources() {
  const [isLoadingComplete, setLoadingComplete] = useState(false);

  useEffect(() => {
    async function loadResourcesAndDataAsync() {
      try {
        await Font.loadAsync({
          'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
          'Poppins-SemiBold': require('../assets/fonts/Poppins-SemiBold.ttf'),
          'Poppins-Bold': require('../assets/fonts/Poppins-Bold.ttf'),
          'Poppins-Medium': require('../assets/fonts/Poppins-Medium.ttf'),
          'Poppins-Light': require('../assets/fonts/Poppins-Light.ttf'),
        });
      } catch (e) {
        console.warn(e);
      } finally {
        setLoadingComplete(true);
        SplashScreen.hideAsync();
      }
    }

    loadResourcesAndDataAsync();
  }, []);

  return isLoadingComplete;
}
```


### Component 4: Updated App Entry Point

**Purpose**: Integrasi font loading dan splash screen management di App.tsx.

```typescript
// App.tsx
import React from 'react';
import { LogBox } from 'react-native';
import AppNavigation from './src/navigation';
import { Provider } from 'react-redux';
import store from './src/store/store';
import { useCachedResources } from './src/hooks/useCachedResources';

LogBox.ignoreAllLogs();

const App = () => {
  const isLoadingComplete = useCachedResources();

  if (!isLoadingComplete) {
    return null;
  }

  return (
    <Provider store={store}>
      <AppNavigation />
    </Provider>
  );
};

export default App;
```

## Data Models

### Pemetaan Dependency (Lama → Baru)

| Package Lama | Package Baru | Catatan |
|---|---|---|
| `react-native-camera` | `expo-camera` | API berbeda, perlu refactor |
| `react-native-qrcode-scanner` | `expo-camera` (barcode) | Gunakan `BarcodeScanningResult` |
| `react-native-image-picker` | `expo-image-picker` | API mirip, wrapper berbeda |
| `react-native-geolocation-service` | `expo-location` | Perlu requestPermissions() manual |
| `react-native-permissions` | Built-in Expo permissions | Hapus, gunakan per-module permissions |
| `react-native-dotenv` | `expo-constants` + `app.config.js` | Perlu update semua import `@env` |
| `@react-native-async-storage/async-storage` | `@react-native-async-storage/async-storage` | Tetap (kompatibel Expo) |
| `@react-native-community/geolocation` | `expo-location` | Konsolidasi dengan geolocation-service |

### Dependencies Tetap (Tidak Berubah)

| Package | Versi | Catatan |
|---|---|---|
| `@reduxjs/toolkit` | ^2.3.0 | Kompatibel |
| `react-redux` | ^8.0.5 | Kompatibel |
| `react-native-maps` | ^1.7.1 | Kompatibel dengan Expo |
| `react-native-reanimated` | ^3.x | Update ke versi Expo SDK 51 |
| `socket.io-client` | ^4.6.1 | Pure JS, kompatibel |
| `@react-navigation/native` | ^6.x | Kompatibel |
| `@gorhom/bottom-sheet` | 4 | Kompatibel |
| `react-native-gesture-handler` | ^2.x | Kompatibel |
| `react-native-svg` | ^13.x | Kompatibel |
| `moment` | ^2.29.4 | Pure JS |


## Algorithmic Pseudocode: Strategi Migrasi

### Algoritma Utama: Urutan Migrasi

```typescript
// Pseudocode: Langkah migrasi berurutan

async function migrateToExpo(): Promise<void> {
  // Phase 1: Setup Branch & Install Expo
  await gitCheckout('feat/migrate-to-expo');
  await runCommand('npx install-expo-modules@latest');
  
  // Phase 2: Konfigurasi Core
  await createAppConfig();       // app.config.js
  await updateBabelConfig();     // babel.config.js
  await createEASConfig();       // eas.json
  await migrateEnvVars();        // @env → expo-constants
  
  // Phase 3: Ganti Native Modules
  await removeOldPackages([
    'react-native-camera',
    'react-native-qrcode-scanner', 
    'react-native-image-picker',
    'react-native-geolocation-service',
    '@react-native-community/geolocation',
    'react-native-permissions',
    'react-native-dotenv',
  ]);
  
  await installExpoPackages([
    'expo-camera',
    'expo-image-picker',
    'expo-location',
    'expo-font',
    'expo-splash-screen',
    'expo-constants',
    'expo-updates',
  ]);
  
  // Phase 4: Update Source Code
  await migrateCameraUsage();      // react-native-camera → expo-camera
  await migrateQRScanner();        // qrcode-scanner → expo-camera barcode
  await migrateImagePicker();      // image-picker → expo-image-picker
  await migrateGeolocation();      // geolocation-service → expo-location
  await migratePermissions();      // react-native-permissions → built-in
  await migrateFontLoading();      // native assets → expo-font
  await migrateEnvImports();       // @env → src/config/env.ts
  
  // Phase 5: Konfigurasi EAS Build
  await setupEASBuild();
  await configureOTAUpdates();
  
  // Phase 6: Validasi
  await verifyAllScreens();
  await runBuild('android');
  await verifyNoRegression();
}
```

**Preconditions:**
- Branch `feat/migrate-to-expo` sudah dibuat dari main/develop
- Node.js versi sesuai `.node-version`
- Akun Expo sudah login (`eas login`)

**Postconditions:**
- Semua screen berfungsi identik
- EAS Build berhasil generate APK
- OTA update bisa di-push
- Tidak ada native module yang masih link manual


## Key Functions with Formal Specifications

### Function 1: Migrasi Camera/QR Scanner

```typescript
// BEFORE: react-native-camera + react-native-qrcode-scanner
import { RNCamera } from 'react-native-camera';
import QRCodeScanner from 'react-native-qrcode-scanner';

// AFTER: expo-camera dengan barcode scanning
import { CameraView, useCameraPermissions } from 'expo-camera';

interface QRScannerScreenProps {
  onScan: (data: string) => void;
  navigation: any;
}

function QRScannerScreen({ onScan, navigation }: QRScannerScreenProps) {
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission) return null;
  if (!permission.granted) {
    // Request permission UI
    return <PermissionRequestView onRequest={requestPermission} />;
  }

  return (
    <CameraView
      style={{ flex: 1 }}
      barcodeScannerSettings={{
        barcodeTypes: ['qr'],
      }}
      onBarcodeScanned={(result) => {
        onScan(result.data);
      }}
    />
  );
}
```

**Preconditions:**
- Permission kamera sudah di-request
- Device memiliki kamera

**Postconditions:**
- QR code terdeteksi menghasilkan callback `onScan` dengan data string
- Behavior identik dengan `react-native-qrcode-scanner`

### Function 2: Migrasi Image Picker

```typescript
// BEFORE
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

// AFTER
import * as ImagePicker from 'expo-image-picker';

async function pickImage(): Promise<string | null> {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.8,
  });

  if (!result.canceled && result.assets.length > 0) {
    return result.assets[0].uri;
  }
  return null;
}

async function takePhoto(): Promise<string | null> {
  const { status } = await ImagePicker.requestCameraPermissionsAsync();
  if (status !== 'granted') return null;

  const result = await ImagePicker.launchCameraAsync({
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.8,
  });

  if (!result.canceled && result.assets.length > 0) {
    return result.assets[0].uri;
  }
  return null;
}
```

**Preconditions:**
- Permission kamera/gallery sudah di-request
- `expo-image-picker` plugin terdaftar di `app.config.js`

**Postconditions:**
- Return URI gambar atau null jika cancelled
- Format URI compatible dengan upload via FormData


### Function 3: Migrasi Geolocation

```typescript
// BEFORE
import Geolocation from 'react-native-geolocation-service';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';

// AFTER
import * as Location from 'expo-location';

interface LocationCoords {
  latitude: number;
  longitude: number;
}

async function getCurrentLocation(): Promise<LocationCoords | null> {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') {
    return null;
  }

  const location = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });

  return {
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
  };
}

async function watchLocation(
  callback: (coords: LocationCoords) => void
): Promise<Location.LocationSubscription> {
  const subscription = await Location.watchPositionAsync(
    {
      accuracy: Location.Accuracy.High,
      distanceInterval: 10,
      timeInterval: 5000,
    },
    (location) => {
      callback({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
    }
  );
  return subscription;
}
```

**Preconditions:**
- Foreground location permission granted
- GPS enabled pada device

**Postconditions:**
- Return koordinat lat/lng atau null jika permission denied
- Watch subscription bisa di-remove untuk stop tracking
- Akurasi minimal `Accuracy.High`

### Function 4: Migrasi Environment Variables (RTK Query Service)

```typescript
// BEFORE (src/store/service/index.ts)
import { APP_ENV } from '@env';
const baseQuery = fetchBaseQuery({ baseUrl: APP_ENV });

// AFTER (src/store/service/index.ts)
import { ENV } from '../../config/env';
const baseQuery = fetchBaseQuery({ baseUrl: ENV.APP_ENV });
```

**Preconditions:**
- `src/config/env.ts` sudah dibuat
- `app.config.js` sudah define `extra.APP_ENV`
- `.env` file tersedia dengan value

**Postconditions:**
- Base URL RTK Query identik dengan sebelumnya
- Tidak ada perubahan behavior API calls
- Token handling tetap via AsyncStorage


## Example Usage

### EAS Build Configuration

```json
// eas.json
{
  "cli": {
    "version": ">= 8.0.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      }
    },
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {
        "buildType": "app-bundle"
      }
    }
  },
  "submit": {
    "production": {
      "android": {
        "serviceAccountKeyPath": "./google-services.json",
        "track": "internal"
      }
    }
  }
}
```

### Updated babel.config.js

```javascript
// babel.config.js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      'react-native-reanimated/plugin', // HARUS paling akhir
    ],
  };
};
```

### Updated package.json Scripts

```json
{
  "scripts": {
    "start": "expo start --dev-client",
    "android": "expo run:android",
    "ios": "expo run:ios",
    "build:dev": "eas build --platform android --profile development",
    "build:preview": "eas build --platform android --profile preview",
    "build:prod": "eas build --platform android --profile production",
    "update": "eas update --branch production",
    "lint": "eslint .",
    "test": "jest"
  }
}
```


## Correctness Properties

### Property 1: No Feature Regression
∀ screen ∈ Screens: screen berfungsi identik sebelum dan sesudah migrasi. Tidak ada perubahan behavior dari perspektif user.

### Property 2: Environment Variable Integrity
∀ API call ∈ RTKQuery: baseUrl === ENV.APP_ENV. Environment variable terload dengan benar dari app.config.js extra.

### Property 3: Permission Handling Complete
∀ permission ∈ {camera, location, gallery}: requestPermission() → granted | denied. Semua permission ter-handle oleh masing-masing Expo module.

### Property 4: Font Loading Guarantee
∀ font ∈ {'Poppins-Regular', 'Poppins-SemiBold'}: Font.isLoaded(font) === true sebelum screen pertama render. Splash screen ditampilkan selama loading.

### Property 5: Auth Flow Unchanged
AsyncStorage.getItem('user_token') dan AsyncStorage.getItem('role') behavior identical. Token dan role persistence tidak terganggu.

### Property 6: Real-time Communication Intact
Socket.IO connection ke URL_SOCKET tetap berfungsi. Emit dan receive events identik.

### Property 7: Build Success
EAS Build menghasilkan APK/AAB yang installable dan semua native module berfungsi di runtime.

### Property 8: OTA Delivery
expo-updates: eas update → client menerima JS bundle baru tanpa install ulang.

## Error Handling

### Error Scenario 1: Permission Denied

**Condition**: User menolak permission kamera/lokasi/gallery
**Response**: Tampilkan UI informatif dengan tombol "Buka Pengaturan" menggunakan `Linking.openSettings()`
**Recovery**: Re-request permission saat user kembali ke app

### Error Scenario 2: Font Loading Gagal

**Condition**: Font file tidak ditemukan atau corrupt saat runtime
**Response**: Catch error, log warning, gunakan system font sebagai fallback
**Recovery**: App tetap berjalan dengan system font default

### Error Scenario 3: Environment Variable Kosong

**Condition**: `APP_ENV` atau `URL_SOCKET` undefined di `app.config.js`
**Response**: Throw error saat startup dengan pesan jelas
**Recovery**: Developer perlu set `.env` file dengan value yang benar

### Error Scenario 4: EAS Build Failure

**Condition**: Native module incompatible atau konfigurasi salah
**Response**: EAS menampilkan build log dengan error detail
**Recovery**: Fix konfigurasi di `app.config.js` plugins atau native code


## Testing Strategy

### Unit Testing Approach

- Test `src/config/env.ts` — pastikan ENV variables terload
- Test font loading hook — pastikan `useCachedResources` return true setelah load
- Test RTK Query service — pastikan baseUrl dari ENV (mock Constants)
- Test permission request wrappers

### Integration Testing Approach

- Build dev client via EAS → install di device fisik
- Verifikasi setiap screen yang menggunakan native module:
  - Camera scan QR (Scan Add Mesin, Barcode)
  - Image picker (Upload Bukti Transfer, Edit Profile)
  - Geolocation (Checkin, Task Maps, Live Tracking)
- Verifikasi OTA update delivery

### Smoke Test Checklist

| Screen | Fitur Kritis | Module |
|--------|-------------|--------|
| Login | Auth flow | AsyncStorage |
| Beranda Teknisi | Dashboard load | RTK Query |
| Task Detail | Maps display | react-native-maps |
| Checkin/Checkout | GPS location | expo-location |
| Scan Add Mesin | QR scan | expo-camera |
| Upload Bukti | Image pick | expo-image-picker |
| Live Tracking | Socket emit | socket.io-client |
| Profile | Font render | expo-font |

## Performance Considerations

- **Startup Time**: Font loading via `expo-font` mungkin sedikit lebih lambat dari native assets. Mitigasi: gunakan `SplashScreen.preventAutoHideAsync()` agar tidak ada flash of unstyled text.
- **Bundle Size**: Expo modules menambah bundle size ~2-5MB. Trade-off acceptable untuk DX improvement.
- **OTA Update Size**: Hanya JS bundle yang di-update OTA. Native code changes tetap perlu full build via EAS.
- **Build Time**: EAS Cloud build mungkin lebih lambat dari local build. Mitigasi: gunakan cache dan profil build yang tepat.

## Security Considerations

- **Environment Variables**: `app.config.js` dengan `extra` field ter-embed di app bundle. Jangan simpan secret key di sini. Gunakan EAS Secrets untuk build-time secrets.
- **EAS Secrets**: Untuk API keys sensitif (Google Maps key, dll), gunakan `eas secret:create` dan akses via `process.env` di `app.config.js`.
- **Token Storage**: `AsyncStorage` tetap digunakan untuk token. Pertimbangkan migrasi ke `expo-secure-store` untuk sensitive data di future iteration.
- **OTA Updates**: Pastikan `expo-updates` hanya pull dari channel yang benar. Konfigurasi runtime version policy agar update hanya compatible dengan native binary yang sesuai.

## Dependencies

### Packages Baru (Expo)

| Package | Versi Target | Purpose |
|---|---|---|
| `expo` | ~51.x | Core Expo SDK |
| `expo-camera` | ~15.x | Kamera + barcode scan |
| `expo-image-picker` | ~15.x | Pick image dari gallery/kamera |
| `expo-location` | ~17.x | GPS location service |
| `expo-font` | ~12.x | Runtime font loading |
| `expo-splash-screen` | ~0.27.x | Splash screen management |
| `expo-constants` | ~16.x | Akses app config extra |
| `expo-updates` | ~0.25.x | OTA update support |
| `expo-dev-client` | ~4.x | Custom dev client |
| `dotenv` | ^16.x | Load .env di app.config.js |

### Packages Dihapus

| Package | Alasan |
|---|---|
| `react-native-camera` | Diganti expo-camera |
| `react-native-qrcode-scanner` | Diganti expo-camera barcode |
| `react-native-image-picker` | Diganti expo-image-picker |
| `react-native-geolocation-service` | Diganti expo-location |
| `@react-native-community/geolocation` | Diganti expo-location |
| `react-native-permissions` | Built-in di Expo modules |
| `react-native-dotenv` | Diganti expo-constants + dotenv |
| `metro-react-native-babel-preset` | Diganti babel-preset-expo |

### Packages Update Versi

| Package | Versi Lama | Versi Baru | Alasan |
|---|---|---|---|
| `react-native` | 0.71.8 | 0.74.x | Expo SDK 51 requirement |
| `react` | 18.2.0 | 18.2.0 | Tetap |
| `react-native-reanimated` | ^3.1.0 | ~3.10.x | Kompatibilitas Expo SDK 51 |
| `react-native-gesture-handler` | ^2.10.1 | ~2.16.x | Kompatibilitas |
| `react-native-screens` | ^3.20.0 | ~3.31.x | Kompatibilitas |
| `react-native-safe-area-context` | ^4.5.3 | ~4.10.x | Kompatibilitas |
| `typescript` | 4.8.4 | ~5.3.x | Expo SDK 51 requirement |
