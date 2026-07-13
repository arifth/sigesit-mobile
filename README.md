# SIGESIT Mobile

**Sistem Informasi Gangguan Kerusakan Mesin Fotocopy Terpadu**

Field Team Management Application — Mengelola pekerjaan teknisi lapangan, lokasi, tugas, dan laporan secara real-time.

## Overview

Aplikasi mobile untuk manajemen tim field service yang menangani perbaikan mesin fotocopy. Dua role utama: **Teknisi** (field engineer) dan **Customer** (pemilik mesin).

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native 0.74 + Expo SDK 51 |
| Language | TypeScript 5.3 |
| State | Redux Toolkit (RTK Query) |
| Navigation | React Navigation 6 (Native Stack) |
| Maps | react-native-maps |
| Real-time | Socket.IO (teknisi) + Polling (customer) |
| Push Notification | Expo Push Notification Service |
| Location | expo-location |
| Camera | expo-camera |
| Image | expo-image-picker |
| Font | expo-font (Poppins) |
| Storage | AsyncStorage |

## Features

### Teknisi
- Daily Task management (Waiting/Pending/Repeat/Done)
- GPS-based Check-in/Check-out dengan geofencing
- Selfie attendance (foto wajib)
- Response time tracking (target 2.5 jam)
- Live location emit via WebSocket
- Offline mode (queue saat tidak ada sinyal, auto-sync)
- Input task baru dari lapangan
- KPI & Performance dashboard

### Customer
- Call Service (form laporan gangguan)
- Tracking posisi teknisi (polling 10s)
- Rating & review teknisi
- Machine history (service record)

### Manager/Admin
- Assign task ke teknisi
- Monitor & tracking real-time
- Approve report + signature digital
- KPI dashboard & leaderboard
- Cuti management

## Architecture

```
┌──────────────────────────────────────────────┐
│  Mobile App (React Native + Expo)            │
│  ├── Teknisi: WebSocket + RTK Query          │
│  └── Customer: Polling (RTK Query 10s)       │
└──────────────────┬───────────────────────────┘
                   │
┌──────────────────▼───────────────────────────┐
│  Backend API (REST + Socket.IO)              │
│  Server: 1 VM, 2vCPU, 2GB RAM               │
│  ├── REST API (task, auth, attendance)       │
│  ├── Socket.IO (50 teknisi live tracking)    │
│  └── Expo Push (notification delivery)       │
└──────────────────────────────────────────────┘
```

## User Scale

| Role | Count | Connection |
|------|-------|-----------|
| Teknisi | ~50 | WebSocket (persistent) |
| Customer | ~1000 | Polling (10-30s interval) |
| Manager/Admin | ~5 | Polling (30s) |

## Screens

| Screen | Description |
|--------|-------------|
| Splash | Preload auth + profile + fonts |
| Login | Email/password + OAuth (Google/Microsoft) |
| Daily Task | Task cards with status badges + response time |
| Attendance | GPS map, geofence validation, check-in/out, streak |
| Profile | Avatar, role, KPI shortcut, settings, logout |
| Maps/Tracking | Real-time position + directions |
| Call Service | Customer form laporan gangguan |

## Development

### Prerequisites
- Node.js (see `.node-version`)
- JDK 17 (Azul Zulu recommended)
- Android SDK (via Android Studio)
- Watchman

### Setup
```bash
npm install
```

### Run
```bash
# Start Metro + open on Android emulator
npm run android

# Start Metro only
npm run start

# Lint
npm run lint

# Test
npm run test
```

### Build (EAS)
```bash
# Development APK
npm run build:dev

# Preview APK (internal distribution)
npm run build:preview

# Production AAB (Play Store)
npm run build:prod

# Push OTA update
npm run update
```

## Project Structure

```
.
├── App.tsx                    # Entry — Redux Provider + Font loading
├── index.js                   # Expo registerRootComponent
├── app.config.js              # Expo configuration
├── eas.json                   # EAS Build profiles
├── src/
│   ├── assets/fonts/          # Poppins font files
│   ├── config/env.ts          # Environment variables (expo-constants)
│   ├── component/             # Reusable UI components
│   ├── hooks/                 # Custom hooks (useCachedResources)
│   ├── navigation/            # React Navigation stack
│   ├── pages/                 # Feature screens
│   │   ├── Auth/              # Login
│   │   ├── Beranda/           # Dashboard
│   │   ├── Checkin/           # Attendance
│   │   ├── Task/              # Task management
│   │   ├── Profile/           # User profile
│   │   ├── Performance/       # KPI
│   │   └── Client/            # Customer screens
│   ├── store/                 # Redux + RTK Query
│   │   ├── service/index.ts   # Base API (fetchBaseQuery + 401 handler)
│   │   ├── useCase/           # RTK Query endpoints per domain
│   │   └── store.js           # configureStore
│   ├── styles/colors/         # Design tokens
│   └── types/                 # TypeScript declarations
├── android/                   # Native Android (Expo prebuild)
└── ios/                       # Native iOS
```

## Sprint Roadmap

| Sprint | Focus | Key Deliverables |
|--------|-------|-----------------|
| 1 | Foundation & Offline | Splash preload, offline queue, geofencing, push notif setup |
| 2 | Task Management | Status progression, response time, signature digital, reminder |
| 3 | Live Update (Hybrid) | WebSocket teknisi, polling customer, push notifications |
| 4 | KPI & Attendance | Dashboard, leaderboard, selfie attendance |
| 5 | RBAC & Customer | Role-based UI, call service form, machine history |

## Documentation

- `.kiro/docs/user-journeys.md` — 8 user journey scenarios + UML diagrams
- `.kiro/docs/design/README.md` — UI design specifications
- `.kiro/docs/requirements-update.md` — Requirements from UI mockups
- `.kiro/specs/` — Feature specs (requirements, design, tasks)

## Environment Variables

```env
APP_ENV=https://api.sigesit.com
URL_SOCKET=https://socket.sigesit.com
```

## License

Private — PT. [Company Name]
