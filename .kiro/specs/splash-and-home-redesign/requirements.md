# Requirements Document

## Introduction

Dokumen ini mendefinisikan requirements untuk redesign Splash Screen dan pembuatan Home Screen (Daily Task) baru pada aplikasi SIGESIT Mobile. Scope mencakup komponen visual baru (SplashScreen, HomeScreen, TaskCard, BottomTabNav, StatusBadge) serta perubahan navigasi sementara untuk keperluan development.

## Glossary

- **SplashScreen**: Halaman awal yang tampil saat aplikasi booting, menampilkan branding dan indikator loading
- **HomeScreen**: Halaman utama teknisi yang menampilkan daftar tugas harian (Daily Task)
- **TaskCard**: Komponen kartu reusable yang menampilkan informasi satu task (perusahaan, alamat, status, waktu, action)
- **BottomTabNav**: Komponen navigasi bar bawah dengan 3 tab (Task, Attendance, Profile)
- **StatusBadge**: Komponen pill badge kecil yang menampilkan status task dengan warna sesuai
- **TaskStatus**: Enum status task: 'waiting' | 'pending' | 'repeat' | 'done'
- **FadeAnimation**: Animasi transisi opacity dari 1 ke 0 menggunakan React Native Animated API
- **AppNavigation**: Sistem navigasi utama aplikasi berbasis React Navigation Native Stack

## Requirements

### Requirement 1: Splash Screen UI

**User Story:** Sebagai pengguna, saya ingin melihat splash screen berdesain dark navy yang profesional saat aplikasi loading, sehingga saya mengetahui aplikasi sedang diinisialisasi.

#### Acceptance Criteria

1. WHEN aplikasi pertama kali dibuka, THE SplashScreen SHALL menampilkan background berwarna dark navy (#0A1F3E) full screen
2. WHEN SplashScreen ditampilkan, THE SplashScreen SHALL menampilkan logo SIGESIT di posisi center vertikal
3. WHEN SplashScreen ditampilkan, THE SplashScreen SHALL menampilkan teks "SIGESIT" berwarna putih dengan font Poppins-SemiBold di bawah logo
4. WHEN SplashScreen ditampilkan, THE SplashScreen SHALL menampilkan subtitle "Integrated Photocopier Repair Information System" berwarna light gray (#94A3B8)
5. WHEN SplashScreen ditampilkan, THE SplashScreen SHALL menampilkan teks loading "SYSTEM INITIALIZING" dalam format uppercase berwarna light gray
6. WHEN SplashScreen ditampilkan, THE SplashScreen SHALL menampilkan footer "DIGITAL SERVICE NODE" dengan garis horizontal di kedua sisi
7. WHEN resource loading selesai, THE SplashScreen SHALL menjalankan fade out animation selama 800ms setelah delay 1.5 detik
8. WHEN fade out animation selesai, THE SplashScreen SHALL melakukan navigation.replace ke HomeScreen

### Requirement 2: Home Screen (Daily Task) Layout dan Behavior

**User Story:** Sebagai teknisi, saya ingin melihat daftar tugas harian saya dalam tampilan yang informatif dan mudah diakses, sehingga saya dapat mengelola pekerjaan dengan efisien.

#### Acceptance Criteria

1. WHEN HomeScreen ditampilkan, THE HomeScreen SHALL menampilkan header dengan hamburger menu icon di kiri, connectivity icon, dan notification bell icon di kanan
2. WHEN HomeScreen ditampilkan, THE HomeScreen SHALL menampilkan judul "Daily Task" dengan tanggal hari ini dalam format "DayName, DD Mon YYYY"
3. WHEN HomeScreen ditampilkan, THE HomeScreen SHALL menampilkan daftar TaskCard dalam ScrollView vertikal
4. WHEN HomeScreen ditampilkan, THE HomeScreen SHALL menampilkan FAB (Floating Action Button) bertuliskan "+ Input New Task" di bagian bawah konten
5. WHEN HomeScreen ditampilkan, THE HomeScreen SHALL menampilkan BottomTabNav di bagian paling bawah layar
6. WHEN daftar task kosong, THE HomeScreen SHALL menampilkan pesan "Tidak ada tugas hari ini"

### Requirement 3: TaskCard Component

**User Story:** Sebagai teknisi, saya ingin melihat detail setiap task dalam kartu yang informatif dengan status visual yang jelas, sehingga saya dapat dengan cepat memahami status dan tindakan yang diperlukan.

#### Acceptance Criteria

1. THE TaskCard SHALL menerima props: companyName, address, status, targetTime, remainingTime, completedTime, responseTime, isExceedingTarget, actionButtonText, dan onActionPress
2. WHEN TaskCard dirender, THE TaskCard SHALL menampilkan company name, address, dan StatusBadge sesuai status
3. WHEN status adalah 'waiting', 'pending', atau 'repeat', THE TaskCard SHALL menampilkan target time dan remaining time
4. WHEN status adalah 'done', THE TaskCard SHALL menampilkan completed time dan response time tanpa action button
5. WHEN status bukan 'done', THE TaskCard SHALL menampilkan action button dengan teks sesuai status (waiting='Start Travel', pending='Next Action', repeat='Start Repair')
6. WHEN isExceedingTarget bernilai true DAN status bukan 'done', THE TaskCard SHALL menampilkan warning text "Exceeding Target" berwarna merah
7. WHEN status adalah 'repeat', THE TaskCard SHALL menampilkan left border berwarna merah (#EF4444)
8. WHEN action button di-tap, THE TaskCard SHALL memanggil callback onActionPress

### Requirement 4: BottomTabNav Component

**User Story:** Sebagai teknisi, saya ingin navigasi cepat antar fitur utama melalui tab bar di bawah layar, sehingga saya dapat berpindah halaman tanpa banyak langkah.

#### Acceptance Criteria

1. THE BottomTabNav SHALL menampilkan 3 tab: Task, Attendance, dan Profile masing-masing dengan icon dan label
2. THE BottomTabNav SHALL menerima props activeTab dan onTabPress
3. WHEN sebuah tab aktif, THE BottomTabNav SHALL menampilkan tab tersebut dengan warna navy (#0A1F3E) pada icon dan label
4. WHEN sebuah tab tidak aktif, THE BottomTabNav SHALL menampilkan tab tersebut dengan warna gray (#64748B) pada icon dan label
5. WHEN pengguna menekan sebuah tab, THE BottomTabNav SHALL memanggil onTabPress callback dengan nama tab yang ditekan

### Requirement 5: StatusBadge Component

**User Story:** Sebagai teknisi, saya ingin melihat status task secara visual melalui badge berwarna, sehingga saya dapat membedakan status setiap task dengan cepat.

#### Acceptance Criteria

1. THE StatusBadge SHALL menerima props status (TaskStatus) dan optional label (string)
2. WHEN status adalah 'waiting', THE StatusBadge SHALL menampilkan badge dengan background #E2E8F0 dan teks berwarna #64748B
3. WHEN status adalah 'pending', THE StatusBadge SHALL menampilkan badge dengan background #FEF3C7 dan teks berwarna #D97706
4. WHEN status adalah 'repeat', THE StatusBadge SHALL menampilkan badge dengan background #FEE2E2 dan teks berwarna #DC2626
5. WHEN status adalah 'done', THE StatusBadge SHALL menampilkan badge dengan background #D1FAE5 dan teks berwarna #059669
6. THE StatusBadge SHALL menampilkan teks dalam format uppercase dengan pill shape (border-radius rounded)
7. WHEN label prop disediakan, THE StatusBadge SHALL menggunakan label tersebut sebagai teks badge, menggantikan default label dari status

### Requirement 6: Navigation Update (Temporary)

**User Story:** Sebagai developer, saya ingin mengubah initial route langsung ke HomeScreen (skip login) sementara, sehingga saya dapat mengembangkan dan menguji tampilan Home tanpa perlu login.

#### Acceptance Criteria

1. WHILE dalam mode development, THE AppNavigation SHALL menggunakan 'Home' sebagai initial route pada MainStackNavigation
2. WHEN HomeScreen belum terdaftar di MainStackNavigation, THE AppNavigation SHALL mendaftarkan screen 'Home' dengan component HomeScreen
3. THE AppNavigation SHALL mempertahankan semua route yang sudah ada tanpa perubahan
