# Requirements: Detail Task Screen

## Requirement 1: Navigasi dari Home ke Detail Task

### Acceptance Criteria

1.1 Ketika user menekan action button pada TaskCard di HomeScreen, aplikasi menavigasi ke screen 'DetailTaskNew' dengan membawa parameter task yang sesuai.

1.2 Screen 'DetailTaskNew' terdaftar di MainStackNavigation dengan `headerShown: false`.

1.3 Parameter navigasi (`TaskDetailParams`) berisi semua field yang diperlukan: id, companyName, address, status, taskType, estimatedArrival, remainingDistance, machineName, machineSerial, teknisiName, teknisiRating, teknisiRole, teknisiPhone, progressStep, originCoord, destCoord.

---

## Requirement 2: Layout Screen Detail Task

### Acceptance Criteria

2.1 Screen menampilkan header dengan hamburger menu icon (kiri), teks "SIGESIT" (tengah), dan notification bell icon (kanan).

2.2 Bagian map menempati sekitar 40% atas layar, menampilkan MapView dari `react-native-maps` dengan marker origin dan destination.

2.3 Bottom sheet (menggunakan `@gorhom/bottom-sheet`) ditampilkan dengan drag handle di atas, rounded top corners, dan snap points minimal 2 posisi (collapsed ~40% dan expanded ~85%).

2.4 Bottom navigation bar (BottomTabNav) tetap ditampilkan di bagian bawah layar dengan label Bahasa Indonesia: Tugas, Presensi, Profil.

---

## Requirement 3: Konten Bottom Sheet - Header & Company

### Acceptance Criteria

3.1 Di bagian atas bottom sheet, ditampilkan judul "Detail Tugas" di sebelah kiri dan status badge "Sedang Berjalan" (dengan green dot + outlined pill) di sebelah kanan.

3.2 Di bawah judul, ditampilkan nama perusahaan (companyName) dengan font bold dan warna navy.

---

## Requirement 4: Info Cards (Tipe Tugas & Estimasi Kedatangan)

### Acceptance Criteria

4.1 Dua InfoCard ditampilkan berdampingan (side by side, masing-masing ~50% lebar) dengan background light gray dan rounded corners.

4.2 InfoCard kiri menampilkan label "TIPE TUGAS" (uppercase, kecil), value berisi tipe tugas (e.g. "Perbaikan Mesin Fotokopi"), dan sub-value berisi error code berwarna merah (e.g. "Error 501").

4.3 InfoCard kanan menampilkan label "ESTIMASI KEDATANGAN" (uppercase, kecil), value berisi estimasi waktu dengan font lebih besar dan warna biru/navy (e.g. "12 menit"), dan sub-value berisi jarak tersisa berwarna gray (e.g. "0.8 km tersisa").

---

## Requirement 5: Machine Info & Address

### Acceptance Criteria

5.1 Di bawah info cards, ditampilkan baris informasi mesin dengan printer icon di kiri diikuti teks nama mesin dan serial number (e.g. "Canon imageRUNNER 2625i (SN: 8820-X)").

5.2 Di bawah machine info, ditampilkan baris alamat dengan pin/map-pin icon di kiri diikuti teks alamat lengkap.

---

## Requirement 6: Progress Stepper

### Acceptance Criteria

6.1 Komponen ProgressStepper menampilkan 4 langkah horizontal: MULAI, DI JALAN, SAMPAI, SELESAI.

6.2 Step yang sudah selesai (completed) ditampilkan sebagai circle biru dengan checkmark putih di dalamnya.

6.3 Step yang sedang aktif (active) ditampilkan sebagai filled blue dot.

6.4 Step yang belum dicapai (upcoming) ditampilkan sebagai empty circle dengan gray border.

6.5 Antar step dihubungkan oleh garis horizontal: biru solid untuk step yang sudah completed, gray untuk yang belum.

6.6 Label teks ditampilkan di bawah setiap step circle.

---

## Requirement 7: Teknisi Bertugas Section

### Acceptance Criteria

7.1 Section "TEKNISI BERTUGAS" ditampilkan dengan label uppercase sebagai header.

7.2 TeknisiCard menampilkan avatar circular di kiri, nama teknisi (bold) dan rating bintang + role di tengah, serta tombol telepon (outlined circle dengan phone icon) di kanan.

7.3 Ketika tombol telepon ditekan, aplikasi membuka dialer dengan nomor telepon teknisi menggunakan `Linking.openURL('tel:...')`.

---

## Requirement 8: Komponen Reusable

### Acceptance Criteria

8.1 Komponen `ProgressStepper` dibuat di `src/component/ProgressStepper/index.tsx` dan menerima props berupa array of steps dengan status masing-masing.

8.2 Komponen `InfoCard` dibuat di `src/component/InfoCard/index.tsx` dan menerima props: label, value, subValue (optional), subValueColor (optional), valueSize (optional).

8.3 Komponen `TeknisiCard` dibuat di `src/component/TeknisiCard/index.tsx` dan menerima props: name, rating, role, phone, avatarUri (optional), onCallPress (optional).

8.4 Semua komponen baru menggunakan TypeScript dengan interface props yang ter-definisi dengan jelas.

8.5 Semua komponen menggunakan warna dari `src/styles/colors`, font Poppins, dan `RFValue` untuk font sizing.
