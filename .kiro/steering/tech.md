# Tech Stack

## Language & Runtime
- React Native 0.71.8
- TypeScript 4.8.4 (tsconfig extends @tsconfig/react-native)
- Node.js (lihat .node-version)

## Core Libraries
| Library | Purpose |
|---------|---------|
| react-native 0.71.8 | Mobile framework |
| @react-navigation/native + native-stack | Navigation (Stack Navigator) |
| @reduxjs/toolkit | State management (RTK Query + Slices) |
| react-redux | Redux bindings |
| redux-thunk | Async actions (legacy reducers) |
| axios | HTTP client (legacy API calls) |
| socket.io-client | Real-time communication |
| react-native-maps | Google Maps integration |
| react-native-geolocation-service | GPS location |
| react-native-geocoding | Reverse geocoding |
| react-native-camera | Camera access |
| react-native-qrcode-scanner | QR code scanning |
| react-native-qrcode-svg | QR code generation |
| react-native-image-picker | Photo upload |
| react-native-vector-icons | Icon library (FontAwesome5, Feather) |
| @react-native-async-storage/async-storage | Local storage |
| moment | Date formatting |
| react-native-responsive-fontsize | Responsive text sizing |
| @gorhom/bottom-sheet | Bottom sheet UI |
| react-native-reanimated | Animations |
| react-native-dotenv | Environment variables |

## Build & Run Commands

```bash
# Start Metro bundler
npx react-native start

# Run on Android
npx react-native run-android

# Run on iOS
npx react-native run-ios

# Lint
npx eslint .

# Test
npx jest
```

## Configuration
- `.env` — Environment variables (APP_ENV base URL, URL_SOCKET)
- `app.json` — App name: "sigesit"
- Font family: Poppins (Regular, SemiBold)

## Important Notes
- `.env` contains API URLs — NEVER commit to git
- Google Geocoder API key is hardcoded in some files (should be moved to env)
- Project uses mix of .js, .jsx, and .tsx files
- Two state management approaches coexist: legacy Redux (thunk + reducers) and modern RTK Query
