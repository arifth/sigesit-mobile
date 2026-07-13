# Design Document: Detail Task Screen

## Overview

Fitur Detail Task Screen (Detail Tugas) menampilkan informasi lengkap sebuah tugas teknisi, meliputi peta rute perjalanan, informasi perusahaan, tipe tugas, estimasi kedatangan, detail mesin, alamat, progress stepper, dan info teknisi bertugas. Screen ini diakses melalui navigasi dari Home screen ketika user menekan action button pada `TaskCard`.

Desain menggunakan pendekatan bottom sheet overlay di atas map view, sesuai pattern umum aplikasi navigasi/maps. Komponen baru yang dibuat bersifat reusable dan mengikuti konvensi existing project.

## Architecture

```mermaid
graph TD
    A[HomeScreen] -->|onActionPress navigate| B[DetailTaskNew Screen]
    B --> C[Header]
    B --> D[MapSection]
    B --> E[BottomSheet - @gorhom/bottom-sheet]
    E --> F[DetailTugasHeader]
    E --> G[InfoCard x2]
    E --> H[MachineInfo Row]
    E --> I[AddressInfo Row]
    E --> J[ProgressStepper]
    E --> K[TeknisiCard]
    B --> L[BottomTabNav]
```

```mermaid
graph LR
    subgraph Navigation Stack
        Home -->|navigate 'DetailTaskNew', params| DetailTaskNew
    end
    subgraph Existing Components
        StatusBadge
        BottomTabNav
    end
    subgraph New Components
        ProgressStepper
        InfoCard
        TeknisiCard
    end
```

## Sequence Diagrams

### Navigasi dari Home ke Detail Task

```mermaid
sequenceDiagram
    participant U as User
    participant H as HomeScreen
    participant N as React Navigation
    participant D as DetailTaskNew

    U->>H: Tap TaskCard action button
    H->>N: navigation.navigate('DetailTaskNew', { task })
    N->>D: Mount screen with route.params.task
    D->>D: Render MapSection + BottomSheet
    D->>D: Render task detail (company, info cards, stepper, etc.)
```

### Interaksi pada Detail Task

```mermaid
sequenceDiagram
    participant U as User
    participant D as DetailTaskNew
    participant BS as BottomSheet
    participant Map as MapView

    U->>BS: Swipe up/down drag handle
    BS->>BS: Expand/collapse snap points
    U->>Map: Tap location button
    Map->>Map: Animate to current location
    U->>D: Tap phone button (TeknisiCard)
    D->>D: Linking.openURL('tel:...')
```

## Components and Interfaces

### Component 1: DetailTaskNew (Screen)

**Path**: `src/pages/DetailTask/index.tsx`

**Purpose**: Screen utama yang menampilkan peta dan bottom sheet berisi detail tugas.

**Interface**:
```typescript
interface DetailTaskNewProps {
  navigation: NativeStackNavigationProp<RootStackParamList, 'DetailTaskNew'>;
  route: RouteProp<RootStackParamList, 'DetailTaskNew'>;
}

interface TaskDetailParams {
  id: string;
  companyName: string;
  address: string;
  status: TaskStatus;
  taskType: string;
  errorCode?: string;
  estimatedArrival: string;
  remainingDistance: string;
  machineName: string;
  machineSerial: string;
  teknisiName: string;
  teknisiRating: number;
  teknisiRole: string;
  teknisiPhone: string;
  teknisiAvatar?: string;
  progressStep: number; // 0=MULAI, 1=DI JALAN, 2=SAMPAI, 3=SELESAI
  originCoord: { latitude: number; longitude: number };
  destCoord: { latitude: number; longitude: number };
}
```

**Responsibilities**:
- Menerima task params dari navigasi
- Render MapView dengan marker origin/destination
- Render BottomSheet (@gorhom/bottom-sheet) dengan konten detail tugas
- Mengelola snap points bottom sheet (40%, 75%, 95%)

---

### Component 2: ProgressStepper

**Path**: `src/component/ProgressStepper/index.tsx`

**Purpose**: Horizontal step indicator yang menampilkan 4 tahap progress tugas.

**Interface**:
```typescript
type StepStatus = 'completed' | 'active' | 'upcoming';

interface Step {
  label: string;
  status: StepStatus;
}

interface ProgressStepperProps {
  steps: Step[];
}
```

**Responsibilities**:
- Render horizontal stepper dengan 4 langkah: MULAI, DI JALAN, SAMPAI, SELESAI
- Menampilkan visual berbeda per status:
  - `completed`: circle biru dengan checkmark
  - `active`: filled blue dot
  - `upcoming`: empty circle (gray border)
- Render connecting line antar steps (solid biru untuk completed, gray untuk upcoming)
- Label ditampilkan di bawah setiap step

---

### Component 3: InfoCard

**Path**: `src/component/InfoCard/index.tsx`

**Purpose**: Kartu informasi kecil dengan label atas (uppercase) dan value di bawahnya.

**Interface**:
```typescript
interface InfoCardProps {
  label: string;          // e.g. "TIPE TUGAS", "ESTIMASI KEDATANGAN"
  value: string;          // e.g. "Perbaikan Mesin Fotokopi", "12 menit"
  subValue?: string;      // e.g. "Error 501", "0.8 km tersisa"
  subValueColor?: string; // e.g. colors.dangerNew untuk error
  valueSize?: 'normal' | 'large'; // 'large' untuk estimasi kedatangan
}
```

**Responsibilities**:
- Render card dengan background light gray (`colors.bgLight`)
- Label uppercase small di atas
- Value utama (bisa normal atau large font)
- Optional sub-value dengan warna custom
- Border radius 8, padding internal

---

### Component 4: TeknisiCard

**Path**: `src/component/TeknisiCard/index.tsx`

**Purpose**: Card informasi teknisi bertugas dengan avatar, nama, rating, dan tombol telepon.

**Interface**:
```typescript
interface TeknisiCardProps {
  name: string;
  rating: number;
  role: string;
  phone: string;
  avatarUri?: string;
  onCallPress?: () => void;
}
```

**Responsibilities**:
- Render avatar (circular, fallback ke placeholder jika tidak ada URI)
- Nama teknisi (bold)
- Rating bintang + role text
- Tombol telepon (outlined circle, icon phone) di sebelah kanan
- Trigger `Linking.openURL` atau callback `onCallPress`

---

## Data Models

### TaskDetailParams

```typescript
interface TaskDetailParams {
  id: string;
  companyName: string;
  address: string;
  status: 'waiting' | 'pending' | 'repeat' | 'done' | 'in_progress';
  taskType: string;
  errorCode?: string;
  estimatedArrival: string;
  remainingDistance: string;
  machineName: string;
  machineSerial: string;
  teknisiName: string;
  teknisiRating: number;
  teknisiRole: string;
  teknisiPhone: string;
  teknisiAvatar?: string;
  progressStep: number;
  originCoord: Coordinate;
  destCoord: Coordinate;
}

interface Coordinate {
  latitude: number;
  longitude: number;
}
```

**Validation Rules**:
- `id` wajib non-empty string
- `progressStep` integer antara 0-3 (inclusive)
- `teknisiRating` angka antara 0.0–5.0
- `originCoord` dan `destCoord` harus memiliki latitude (-90 s/d 90) dan longitude (-180 s/d 180) yang valid
- `status` hanya boleh salah satu dari enum yang didefinisikan

### Navigation Params (RootStackParamList extension)

```typescript
// Ditambahkan ke type navigasi existing
type RootStackParamList = {
  // ... existing routes
  DetailTaskNew: { task: TaskDetailParams };
};
```

---

## Error Handling

### Error Scenario 1: Map Gagal Load

**Condition**: Google Maps gagal di-render (API key invalid, network error)
**Response**: Tampilkan placeholder view dengan pesan "Peta tidak tersedia" dan ikon map-off
**Recovery**: User bisa retry dengan pull-to-refresh atau kembali ke Home

### Error Scenario 2: Task Params Tidak Lengkap

**Condition**: Navigasi ke DetailTaskNew tanpa params yang cukup
**Response**: Tampilkan fallback values ("-" untuk text, 0 untuk angka) dan log warning
**Recovery**: User bisa navigate back ke Home

### Error Scenario 3: Phone Call Gagal

**Condition**: `Linking.openURL('tel:...')` gagal (no dialer app)
**Response**: Tampilkan Alert "Tidak dapat melakukan panggilan"
**Recovery**: User dismiss alert, bisa coba lagi

---

## Testing Strategy

### Unit Testing Approach

- Test `ProgressStepper` rendering: pastikan step status (completed/active/upcoming) render visual yang benar
- Test `InfoCard`: pastikan label, value, subValue ditampilkan dengan props berbeda
- Test `TeknisiCard`: pastikan avatar, nama, rating, tombol call tampil sesuai props
- Test navigasi params parsing di DetailTaskNew

### Integration Testing Approach

- Test navigasi dari HomeScreen TaskCard → DetailTaskNew dengan mock params
- Test bottom sheet snap points berfungsi
- Test MapView render tanpa crash (dengan mock)

---

## Performance Considerations

- MapView hanya di-render sekali saat mount, hindari re-render berlebihan
- Bottom sheet menggunakan `react-native-reanimated` untuk gesture yang smooth (sudah dependency existing via @gorhom/bottom-sheet)
- Gunakan `React.memo` pada komponen statis (InfoCard, TeknisiCard) karena data tidak berubah setelah mount
- Lazy load map markers jika route polyline complex

---

## Security Considerations

- Nomor telepon teknisi hanya ditampilkan untuk user yang authorized (sudah login)
- Koordinat lokasi sensitif — tidak di-log ke console di production
- API key Google Maps harus dari environment variable, bukan hardcode

---

## Dependencies

| Library | Purpose | Status |
|---------|---------|--------|
| `@gorhom/bottom-sheet` | Bottom sheet UI | Sudah terinstall |
| `react-native-maps` | Google Maps view | Sudah terinstall |
| `react-native-reanimated` | Animasi bottom sheet | Sudah terinstall |
| `react-native-vector-icons` | Icons (Feather, MaterialIcons) | Sudah terinstall |
| `react-native-responsive-fontsize` | Responsive font sizing | Sudah terinstall |
| `@react-navigation/native-stack` | Stack navigation | Sudah terinstall |

Semua dependency sudah tersedia di project — tidak ada library baru yang perlu ditambahkan.
