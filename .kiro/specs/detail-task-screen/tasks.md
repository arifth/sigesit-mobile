# Tasks: Detail Task Screen

## Task 1: Buat komponen InfoCard

- [ ] 1.1 Buat file `src/component/InfoCard/index.tsx` dengan interface `InfoCardProps` (label, value, subValue?, subValueColor?, valueSize?)
- [ ] 1.2 Implementasi render: container light gray bg, label uppercase kecil, value text (normal/large), optional sub-value dengan custom color
- [ ] 1.3 Styling menggunakan `StyleSheet.create`, warna dari `src/styles/colors`, font Poppins, `RFValue` untuk font sizing

## Task 2: Buat komponen ProgressStepper

- [ ] 2.1 Buat file `src/component/ProgressStepper/index.tsx` dengan interface `ProgressStepperProps` (steps: Step[]) dan type `StepStatus`
- [ ] 2.2 Implementasi render horizontal: circle per step + connecting lines + labels di bawah
- [ ] 2.3 Implementasi visual per status: completed (blue circle + checkmark), active (filled blue dot), upcoming (empty gray circle)
- [ ] 2.4 Connecting line: biru solid antara completed steps, gray antara upcoming steps

## Task 3: Buat komponen TeknisiCard

- [ ] 3.1 Buat file `src/component/TeknisiCard/index.tsx` dengan interface `TeknisiCardProps` (name, rating, role, phone, avatarUri?, onCallPress?)
- [ ] 3.2 Implementasi render: avatar circular (kiri), name + rating bintang + role (tengah), phone button outlined circle (kanan)
- [ ] 3.3 Implementasi onCallPress: default ke `Linking.openURL('tel:${phone}')` jika callback tidak disediakan
- [ ] 3.4 Avatar fallback ke placeholder icon jika `avatarUri` tidak ada

## Task 4: Buat screen DetailTaskNew

- [ ] 4.1 Buat file `src/pages/DetailTask/index.tsx` (overwrite atau buat baru sebagai redesigned version) dengan interface props navigation + route
- [ ] 4.2 Implementasi Header: hamburger menu icon | "SIGESIT" text | notification bell icon
- [ ] 4.3 Implementasi MapSection: `react-native-maps` MapView dengan marker origin & destination, menempati ~40% atas layar
- [ ] 4.4 Implementasi BottomSheet menggunakan `@gorhom/bottom-sheet` dengan drag handle, rounded top, snap points [40%, 85%]
- [ ] 4.5 Implementasi konten bottom sheet: Detail Tugas header + StatusBadge, company name, 2x InfoCard side by side, machine info row, address row, ProgressStepper, TeknisiCard
- [ ] 4.6 Integrasi BottomTabNav di bagian bawah screen dengan label Indonesia (Tugas, Presensi, Profil)

## Task 5: Registrasi navigasi dan koneksi dari Home

- [ ] 5.1 Tambah screen 'DetailTaskNew' di `src/navigation/MainStackNavigation.jsx` dengan import dari `src/pages/DetailTask` dan option `headerShown: false`
- [ ] 5.2 Update `onActionPress` pada TaskCard di HomeScreen (`src/pages/Home/index.tsx`) untuk menavigasi ke 'DetailTaskNew' dengan parameter task yang sesuai
- [ ] 5.3 Pastikan params navigasi sesuai dengan interface `TaskDetailParams` yang didefinisikan di design
