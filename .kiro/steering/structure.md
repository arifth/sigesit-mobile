# Project Structure

```
.
├── App.tsx                  # Entry point — Redux Provider + AppNavigation
├── index.js                 # React Native app registry
├── src/
│   ├── assets/
│   │   ├── icons/           # PNG icons (note, cuti, information, profile, etc.)
│   │   └── images/          # PNG images (profile placeholder, etc.)
│   ├── component/           # Reusable UI components
│   │   ├── ButtonComp/      # Generic button
│   │   ├── ButtonPrimaryComp/ # Primary styled button
│   │   ├── FormInputComp/   # Form text input with label
│   │   └── LoadingComp/     # Full-screen loading spinner
│   ├── containers/          # Shared data containers (DataStep1, DataStep2)
│   ├── navigation/
│   │   ├── index.js         # AppNavigation — auth check, token routing
│   │   └── MainStackNavigation.jsx  # All screen routes definition
│   ├── pages/               # Feature screens (one folder per feature)
│   │   ├── Auth/            # Login, Register, VerifikasiOTP
│   │   ├── Beranda/         # Teknisi home dashboard
│   │   ├── Checkin/         # Attendance check-in/out + HistoryAbsen
│   │   ├── Client/          # Customer screens (Beranda, ListMesin, Perbaikan, etc.)
│   │   ├── Performance/     # Teknisi performance view
│   │   ├── Profile/         # Teknisi profile + EditProfile
│   │   ├── Splashscreen/    # Loading splash
│   │   └── Task/            # Task list, DetailTask, Maps, SendDataAbsen, AbsenCheckout
│   ├── store/               # Redux state management
│   │   ├── actions/         # Legacy Redux actions (thunk-based)
│   │   │   ├── customer/    # Customer auth actions
│   │   │   ├── socket/      # Socket connection actions
│   │   │   └── teknisi/     # Teknisi task/performance actions
│   │   ├── reducers/        # Legacy Redux reducers
│   │   │   ├── customers/   # Customer reducers (auth, area, category, mesin, payment, profile)
│   │   │   ├── socket/      # Socket reducer
│   │   │   └── teknisi/     # Teknisi reducers (auth, task, performance)
│   │   ├── service/         # RTK Query base API (createApi with fetchBaseQuery)
│   │   ├── useCase/         # RTK Query endpoint slices (modern approach)
│   │   │   └── auth/        # Auth slice + authService (loginAsUser mutation)
│   │   └── store.js         # Store config (configureStore with both legacy + RTK Query)
│   └── styles/
│       └── colors/          # Color palette constants
├── android/                 # Android native project
├── ios/                     # iOS native project (CocoaPods)
├── __tests__/               # Jest test files
├── .env                     # Environment variables (gitignored)
├── .env.example             # Env template
├── package.json
├── tsconfig.json
└── babel.config.js
```

## Architecture Pattern

Feature-based folder structure with Redux for state:

1. `src/pages/{Feature}/` — Screen components (UI + business logic in same file)
2. `src/store/` — State management split by role (customer vs teknisi)
3. `src/component/` — Shared reusable UI components
4. `src/navigation/` — React Navigation stack (all routes in MainStackNavigation)

## Conventions

- Pages are functional components with hooks
- File naming: folders use PascalCase, files use camelCase or PascalCase
- Screens receive `navigation` prop from React Navigation
- API calls are made directly in components (axios) OR via RTK Query hooks
- Token stored in AsyncStorage under key `user_token`
- Role stored in AsyncStorage under key `role`
- Colors referenced from `src/styles/colors`
- Font: `Poppins-Regular`, `Poppins-SemiBold`
