# Implementation Plan: Splash & Home Redesign

## Overview

Implementasi redesign Splash Screen dan pembuatan Home Screen (Daily Task) baru dengan pendekatan bottom-up: mulai dari design tokens, lalu komponen kecil (StatusBadge), komponen medium (TaskCard, BottomTabNav), halaman (SplashScreen, HomeScreen), dan terakhir wiring navigasi.

## Tasks

- [x] 1. Update design tokens dan colors
  - [x] 1.1 Tambahkan design tokens baru ke `src/styles/colors/index.js`
    - Tambahkan warna navy, navyLight, accent, success, warning, danger, bgLight, textPrimary, textSecondary, textLight, splashBg, splashSubtitle
    - Tambahkan STATUS_COLORS map dan ACTION_BUTTON_TEXT map
    - Pertahankan semua warna existing tanpa perubahan
    - _Requirements: 5.2, 5.3, 5.4, 5.5_

- [x] 2. Implement StatusBadge component
  - [x] 2.1 Buat komponen `src/component/StatusBadge/index.tsx`
    - Implement StatusBadge dengan props: status (TaskStatus) dan optional label
    - Implement `getStatusBadgeStyle()` function yang me-resolve warna berdasarkan status
    - Render pill shape dengan text uppercase, background color, dan text color sesuai status mapping
    - Support custom label override (jika label prop ada, gunakan itu bukan default)
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7_

  - [ ]* 2.2 Write property test untuk StatusBadge color mapping
    - **Property 1: Status badge color mapping adalah total function**
    - **Validates: Requirements 5.2, 5.3, 5.4, 5.5, 5.7**

- [x] 3. Implement TaskCard component
  - [x] 3.1 Buat komponen `src/component/TaskCard/index.tsx`
    - Implement TaskCard dengan semua props sesuai interface di design (companyName, address, status, targetTime, remainingTime, completedTime, responseTime, isExceedingTarget, actionButtonText, onActionPress)
    - Implement `resolveTaskCardDisplay()` pure function untuk logic rendering berdasarkan status
    - Render company name, address, StatusBadge di header card
    - Conditional rendering: target/remaining time untuk non-done, completed/response time untuk done
    - Action button dengan teks sesuai status mapping (waiting=Start Travel, pending=Next Action, repeat=Start Repair)
    - Warning "Exceeding Target" merah jika isExceedingTarget=true dan status bukan done
    - Red left border (#EF4444) khusus untuk status repeat
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8_

  - [ ]* 3.2 Write property test untuk TaskCard display logic
    - **Property 2: Action button presence ditentukan oleh status**
    - **Property 3: Red border eksklusif untuk repeat status**
    - **Property 4: Exceeding warning hanya tampil saat belum selesai**
    - **Property 5: TaskCard display resolution adalah deterministic**
    - **Validates: Requirements 3.4, 3.5, 3.6, 3.7**

- [x] 4. Checkpoint - Verifikasi komponen dasar
  - Ensure all tests pass, ask the user if questions arise.

- [x] 5. Redesign SplashScreen page
  - [x] 5.1 Refactor `src/pages/Splashscreen/index.tsx` dengan design baru
    - Ubah background menjadi dark navy (#0A1F3E) full screen
    - Tampilkan logo SIGESIT (centered vertikal)
    - Tampilkan teks "SIGESIT" (putih, Poppins-SemiBold)
    - Tampilkan subtitle "Integrated Photocopier Repair Information System" (light gray #94A3B8)
    - Tampilkan "SYSTEM INITIALIZING" (uppercase, light gray)
    - Tampilkan footer "DIGITAL SERVICE NODE" dengan horizontal lines
    - Implement fade out animation (Animated API, 800ms duration, delay 1.5s setelah loading selesai, useNativeDriver: true)
    - Setelah animasi selesai, panggil navigation.replace('Home')
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8_

  - [ ]* 5.2 Write unit test untuk SplashScreen
    - Test render elemen UI (logo, text, footer)
    - Test animasi trigger setelah loading selesai
    - Test navigation.replace dipanggil setelah fade out
    - _Requirements: 1.7, 1.8_

- [x] 6. Implement HomeScreen (Daily Task) page
  - [x] 6.1 Buat halaman `src/pages/Home/index.tsx`
    - Implement header: hamburger menu icon (kiri), connectivity icon, notification bell (kanan)
    - Tampilkan judul "Daily Task" + tanggal hari ini (format: "DayName, DD Mon YYYY" via moment)
    - Render ScrollView berisi TaskCard dari mock data (minimal 4 task dengan berbagai status)
    - Tampilkan empty state "Tidak ada tugas hari ini" jika list kosong
    - Tambahkan FAB "+ Input New Task" (pill button, navy background) di bawah content
    - Render BottomTabNav di bottom dengan activeTab="task"
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6_

  - [ ]* 6.2 Write unit test untuk HomeScreen
    - Test render header elements
    - Test empty state message saat task list kosong
    - Test TaskCard count sesuai mock data
    - _Requirements: 2.1, 2.6_

- [x] 7. Implement BottomTabNav component
  - [x] 7.1 Buat komponen `src/component/BottomTabNav/index.tsx`
    - Implement 3 tab items: Task (clipboard icon), Attendance (calendar icon), Profile (user icon)
    - Props: activeTab (TabName) dan onTabPress callback
    - Active tab: icon + label warna navy (#0A1F3E)
    - Inactive tab: icon + label warna gray (#64748B)
    - Panggil onTabPress(tabName) saat tab di-tap
    - Gunakan react-native-vector-icons (Feather atau FontAwesome5)
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

  - [ ]* 7.2 Write unit test untuk BottomTabNav
    - Test render 3 tab labels
    - Test active tab styling
    - Test onTabPress callback invocation
    - _Requirements: 4.1, 4.3, 4.5_

- [x] 8. Update navigation route
  - [x] 8.1 Update `src/navigation/MainStackNavigation.jsx`
    - Import HomeScreen dari `../pages/Home`
    - Tambahkan Stack.Screen 'Home' dengan component HomeScreen dan headerShown: false
    - Ubah initialRouteName menjadi 'Home' (temporary untuk development)
    - Pertahankan semua existing routes tanpa perubahan
    - _Requirements: 6.1, 6.2, 6.3_

- [x] 9. Final checkpoint - Verifikasi end-to-end
  - Ensure all tests pass, ask the user if questions arise.
  - Verifikasi flow: App boot → SplashScreen → fade out → HomeScreen dengan TaskCards
  - Verifikasi BottomTabNav tampil dan clickable
  - Verifikasi semua status badge tampil dengan warna yang benar

## Task Dependency Graph

```json
{
  "waves": [
    { "tasks": ["1"] },
    { "tasks": ["2"] },
    { "tasks": ["3"] },
    { "tasks": ["4"] },
    { "tasks": ["5", "7"] },
    { "tasks": ["6"] },
    { "tasks": ["8"] },
    { "tasks": ["9"] }
  ]
}
```

## Notes

- Tasks marked dengan `*` bersifat optional dan bisa di-skip untuk MVP lebih cepat
- Semua komponen baru menggunakan TypeScript (.tsx)
- Font: Poppins-Regular (body), Poppins-SemiBold (heading/label)
- Icon library: react-native-vector-icons (Feather/FontAwesome5)
- Date formatting: moment.js (sudah ada di project)
- Mock data digunakan sementara sampai API integration
- Property tests menggunakan fast-check library
