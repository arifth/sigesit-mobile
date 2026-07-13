# Design Document: Splash & Home Redesign

## Overview

Feature ini mencakup redesign tampilan Splash Screen dan pembuatan Home Screen (Daily Task) baru berdasarkan mockup UI terbaru. Splash screen akan diganti dari design lama (putih + biru) menjadi dark navy theme dengan animasi loading. Home screen menampilkan daftar tugas harian teknisi dengan task cards yang kaya informasi (status badge, response time, action button). Untuk keperluan development, route awal akan diubah ke Home Screen (skip login).

Scope utama:
1. Splash Screen baru (dark navy, logo, "SYSTEM INITIALIZING", fade out transition)
2. Home Screen / Daily Task dengan ScrollView berisi TaskCard
3. TaskCard component reusable dengan status badge dan action button
4. BottomTabNav component (3 tabs: Task, Attendance, Profile)
5. StatusBadge component (pill badge dengan warna sesuai status)
6. Temporary: ubah initial route ke Home (skip login)

## Architecture

```mermaid
graph TD
    App[App.tsx] --> useCachedResources[useCachedResources hook]
    App --> Navigation[AppNavigation]
    Navigation --> Splash[SplashScreen]
    Splash -->|fade out| Home[HomeScreen]
    
    Home --> Header[Header: Menu + Connectivity + Bell]
    Home --> TaskList[ScrollView TaskCards]
    Home --> FAB[FAB: Input New Task]
    Home --> BottomTab[BottomTabNav]
    
    TaskList --> TaskCard1[TaskCard - Waiting]
    TaskList --> TaskCard2[TaskCard - Pending]
    TaskList --> TaskCard3[TaskCard - Repeat]
    TaskList --> TaskCard4[TaskCard - Done]
    
    TaskCard1 --> StatusBadge[StatusBadge]
    TaskCard1 --> ActionButton[ActionButton]
    
    BottomTab --> TabTask[Task Tab]
    BottomTab --> TabAttendance[Attendance Tab]
    BottomTab --> TabProfile[Profile Tab]
```

## Sequence Diagrams

### App Boot Flow

```mermaid
sequenceDiagram
    participant User
    participant App as App.tsx
    participant Cache as useCachedResources
    participant Splash as SplashScreen
    participant Home as HomeScreen

    User->>App: Buka aplikasi
    App->>Cache: Load fonts + resources
    Cache-->>App: isLoadingComplete = false
    App->>Splash: Render SplashScreen
    Note over Splash: Tampilkan logo + "SYSTEM INITIALIZING"
    Cache-->>App: isLoadingComplete = true
    Splash->>Splash: Trigger fade out animation (800ms)
    Splash->>Home: Navigate ke HomeScreen
    Home->>Home: Render Daily Task list
```

### TaskCard Interaction Flow

```mermaid
sequenceDiagram
    participant User
    participant Home as HomeScreen
    participant Card as TaskCard
    participant Nav as Navigation

    Home->>Card: Render dengan task data + status
    Card->>Card: Tentukan badge color & action text
    User->>Card: Tap action button
    Card->>Nav: onActionPress(task)
    Nav->>Nav: Navigate sesuai status (Travel/NextAction/Repair)
```

## Components and Interfaces

### Component 1: SplashScreen

**Purpose**: Menampilkan splash screen dark navy saat app loading, kemudian fade out ke Home.

**Interface**:
```typescript
// src/pages/Splashscreen/index.tsx
interface SplashScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Splash'>;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
  // Animated.Value untuk fade out
  // useEffect: setelah resources loaded → trigger fade → navigate
}
```

**Responsibilities**:
- Render UI dark navy dengan logo, title, subtitle, loading text, footer
- Menjalankan fade out animation setelah loading selesai
- Navigate ke Home screen setelah animasi selesai

### Component 2: HomeScreen (Daily Task)

**Purpose**: Menampilkan daftar tugas harian teknisi dengan header, task cards, FAB, dan bottom navigation.

**Interface**:
```typescript
// src/pages/Home/index.tsx
interface HomeScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  // State: tasks (mock data sementara)
  // Render: Header + ScrollView<TaskCard[]> + FAB + BottomTabNav
}
```

**Responsibilities**:
- Render header dengan hamburger menu, connectivity icon, notification bell
- Tampilkan judul "Daily Task" + tanggal hari ini
- Render ScrollView berisi TaskCard untuk setiap tugas
- Tampilkan FAB "+ Input New Task" di bottom
- Render BottomTabNav

### Component 3: TaskCard

**Purpose**: Card reusable untuk menampilkan informasi satu task beserta status, waktu, dan action button.

**Interface**:
```typescript
// src/component/TaskCard/index.tsx
type TaskStatus = 'waiting' | 'pending' | 'repeat' | 'done';

interface TaskCardProps {
  companyName: string;
  address: string;
  status: TaskStatus;
  targetTime: string;       // e.g. "2.5h"
  remainingTime?: string;   // e.g. "1.2h"
  completedTime?: string;   // e.g. "14:30"
  responseTime?: string;    // e.g. "3.1h"
  isExceedingTarget?: boolean;
  actionButtonText?: string; // "Start Travel" | "Next Action" | "Start Repair"
  onActionPress?: () => void;
}

const TaskCard: React.FC<TaskCardProps> = (props) => {
  // Render card dengan conditional styling berdasarkan status
}
```

**Responsibilities**:
- Render card dengan company name, address, dan status badge
- Tampilkan target time dan remaining time (atau completed + response time untuk Done)
- Tampilkan warning "Exceeding Target" jika isExceedingTarget = true
- Render action button sesuai status (kecuali Done)
- Terapkan red left border untuk status "repeat"

### Component 4: BottomTabNav

**Purpose**: Bottom navigation bar dengan 3 tabs (Task, Attendance, Profile).

**Interface**:
```typescript
// src/component/BottomTabNav/index.tsx
type TabName = 'task' | 'attendance' | 'profile';

interface BottomTabNavProps {
  activeTab: TabName;
  onTabPress: (tab: TabName) => void;
}

const BottomTabNav: React.FC<BottomTabNavProps> = ({ activeTab, onTabPress }) => {
  // Render 3 tab items dengan icon + label
}
```

**Responsibilities**:
- Render 3 tab items: Task, Attendance, Profile
- Highlight tab aktif (navy color), inactive (gray)
- Trigger callback onTabPress saat tab di-tap

### Component 5: StatusBadge

**Purpose**: Pill badge kecil yang menampilkan status task dengan warna sesuai.

**Interface**:
```typescript
// src/component/StatusBadge/index.tsx
interface StatusBadgeProps {
  status: TaskStatus;
  label?: string; // override default label
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label }) => {
  // Render pill badge dengan background color sesuai status
}
```

**Responsibilities**:
- Map status ke warna: waiting=gray, pending=yellow, repeat=red, done=green
- Render pill shape dengan text uppercase
- Support custom label override

## Data Models

### Task Model (Mock Data)

```typescript
type TaskStatus = 'waiting' | 'pending' | 'repeat' | 'done';

interface Task {
  id: string;
  companyName: string;
  address: string;
  status: TaskStatus;
  targetTime: string;       // format: "Xh" atau "X.Xh"
  remainingTime?: string;   // null jika status = done
  completedTime?: string;   // ISO string, hanya untuk done
  responseTime?: string;    // total response time
  isExceedingTarget: boolean;
  previousVisitInfo?: string; // info kunjungan sebelumnya (untuk repeat)
}
```

**Validation Rules**:
- `id` harus non-empty string
- `companyName` harus non-empty string
- `status` harus salah satu dari: 'waiting' | 'pending' | 'repeat' | 'done'
- `targetTime` harus format "X.Xh" atau "Xh"
- `remainingTime` harus ada jika status bukan 'done'
- `completedTime` dan `responseTime` harus ada jika status = 'done'
- `isExceedingTarget` = true jika responseTime > targetTime

### Status Color Map

```typescript
const STATUS_COLORS: Record<TaskStatus, { bg: string; text: string }> = {
  waiting: { bg: '#E2E8F0', text: '#64748B' },   // gray
  pending: { bg: '#FEF3C7', text: '#D97706' },   // yellow
  repeat:  { bg: '#FEE2E2', text: '#DC2626' },   // red
  done:    { bg: '#D1FAE5', text: '#059669' },    // green
};
```

### Action Button Map

```typescript
const ACTION_BUTTON_TEXT: Record<Exclude<TaskStatus, 'done'>, string> = {
  waiting: 'Start Travel',
  pending: 'Next Action',
  repeat:  'Start Repair',
};
```

### Design Tokens (Colors)

```typescript
// src/styles/colors — tambahan baru
const designColors = {
  // Primary
  navy: '#0A1F3E',
  navyLight: '#1B3A5C',
  
  // Accent
  accent: '#2563EB',
  
  // Semantic
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  
  // Background
  bgLight: '#F8FAFC',
  cardBg: '#FFFFFF',
  
  // Text
  textPrimary: '#1E293B',
  textSecondary: '#64748B',
  textLight: '#94A3B8',
  
  // Splash specific
  splashBg: '#0A1F3E',
  splashSubtitle: '#94A3B8',
};
```

## Algorithmic Pseudocode

### Splash Screen Boot Algorithm

```typescript
// Algoritma boot splash → navigate ke Home
function SplashBootAlgorithm(navigation, isLoadingComplete) {
  // State
  const fadeAnim = new Animated.Value(1); // opacity mulai 1
  
  // PRECONDITION: navigation valid, isLoadingComplete = boolean
  
  // Saat loading selesai:
  useEffect(() => {
    if (isLoadingComplete) {
      // Tunggu sebentar agar user lihat splash
      setTimeout(() => {
        // Fade out animation
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }).start(() => {
          // POSTCONDITION: opacity = 0, navigasi ke Home
          navigation.replace('Home');
        });
      }, 1500); // delay 1.5 detik setelah loading selesai
    }
  }, [isLoadingComplete]);
  
  // INVARIANT: fadeAnim selalu antara 0 dan 1
}
```

### TaskCard Status Resolution

```typescript
// Algoritma menentukan tampilan TaskCard berdasarkan status
function resolveTaskCardDisplay(task: Task): TaskCardDisplay {
  // PRECONDITION: task.status adalah salah satu dari TaskStatus
  
  const badge = STATUS_COLORS[task.status];
  const showActionButton = task.status !== 'done';
  const actionText = showActionButton ? ACTION_BUTTON_TEXT[task.status] : undefined;
  const showRedBorder = task.status === 'repeat';
  const showExceedWarning = task.isExceedingTarget && task.status !== 'done';
  const showCompletedInfo = task.status === 'done';
  
  // POSTCONDITION:
  // - badge selalu memiliki bg dan text color
  // - actionButton ada hanya jika status bukan 'done'
  // - red border hanya untuk status 'repeat'
  // - exceeding warning hanya tampil jika exceeding DAN belum done
  
  return {
    badge,
    showActionButton,
    actionText,
    showRedBorder,
    showExceedWarning,
    showCompletedInfo,
  };
}
```

### StatusBadge Color Resolution

```typescript
// Algoritma resolve warna badge
function getStatusBadgeStyle(status: TaskStatus): { backgroundColor: string; color: string; label: string } {
  // PRECONDITION: status adalah valid TaskStatus
  
  const colorMap = STATUS_COLORS[status];
  const labelMap: Record<TaskStatus, string> = {
    waiting: 'Waiting',
    pending: 'Pending',
    repeat: 'Repeat',
    done: 'Done',
  };
  
  // POSTCONDITION: return object selalu memiliki backgroundColor, color, dan label
  return {
    backgroundColor: colorMap.bg,
    color: colorMap.text,
    label: labelMap[status],
  };
}
```

## Key Functions with Formal Specifications

### Function 1: getStatusBadgeStyle()

```typescript
function getStatusBadgeStyle(status: TaskStatus): StatusBadgeStyle
```

**Preconditions:**
- `status` adalah salah satu: 'waiting' | 'pending' | 'repeat' | 'done'

**Postconditions:**
- Return object dengan `backgroundColor`, `color`, `label` yang semuanya non-empty string
- `backgroundColor` dan `color` adalah valid hex color string
- `label` adalah capitalized version dari status

**Loop Invariants:** N/A

### Function 2: resolveTaskCardDisplay()

```typescript
function resolveTaskCardDisplay(task: Task): TaskCardDisplay
```

**Preconditions:**
- `task` memiliki semua required fields sesuai Task interface
- `task.status` adalah valid TaskStatus

**Postconditions:**
- `showActionButton` = true jika dan hanya jika status ≠ 'done'
- `actionText` defined jika dan hanya jika `showActionButton` = true
- `showRedBorder` = true jika dan hanya jika status = 'repeat'
- `showExceedWarning` = true jika dan hanya jika `isExceedingTarget` = true DAN status ≠ 'done'
- `showCompletedInfo` = true jika dan hanya jika status = 'done'

**Loop Invariants:** N/A

### Function 3: getActionButtonText()

```typescript
function getActionButtonText(status: TaskStatus): string | undefined
```

**Preconditions:**
- `status` adalah valid TaskStatus

**Postconditions:**
- Return 'Start Travel' jika status = 'waiting'
- Return 'Next Action' jika status = 'pending'
- Return 'Start Repair' jika status = 'repeat'
- Return undefined jika status = 'done'

**Loop Invariants:** N/A

## Example Usage

```typescript
// === SplashScreen Usage ===
// Di App.tsx, SplashScreen ditampilkan sebagai initial route
// Setelah useCachedResources selesai, splash fade out → Home

// === TaskCard Usage ===
import { TaskCard } from '../component/TaskCard';

// Waiting task
<TaskCard
  companyName="PT. Maju Bersama"
  address="Jl. Sudirman No. 45, Jakarta Selatan"
  status="waiting"
  targetTime="2.5h"
  remainingTime="1.2h"
  isExceedingTarget={false}
  actionButtonText="Start Travel"
  onActionPress={() => navigation.navigate('Maps', { taskId: '1' })}
/>

// Repeat task (red left border)
<TaskCard
  companyName="PT. Global Tech"
  address="Jl. Gatot Subroto No. 12"
  status="repeat"
  targetTime="3h"
  remainingTime="0.5h"
  isExceedingTarget={false}
  previousVisitInfo="Kunjungan ke-2"
  actionButtonText="Start Repair"
  onActionPress={() => navigation.navigate('DetailTask', { taskId: '3' })}
/>

// Done task (no action button)
<TaskCard
  companyName="PT. Karya Digital"
  address="Jl. HR Rasuna Said Kav. 5"
  status="done"
  targetTime="2h"
  completedTime="14:30"
  responseTime="1.8h"
  isExceedingTarget={false}
/>

// === StatusBadge Usage ===
import { StatusBadge } from '../component/StatusBadge';

<StatusBadge status="waiting" />
<StatusBadge status="pending" />
<StatusBadge status="repeat" />
<StatusBadge status="done" label="Selesai" /> // custom label

// === BottomTabNav Usage ===
import { BottomTabNav } from '../component/BottomTabNav';

<BottomTabNav
  activeTab="task"
  onTabPress={(tab) => {
    if (tab === 'attendance') navigation.navigate('Checkin');
    if (tab === 'profile') navigation.navigate('Profile');
  }}
/>
```

## Error Handling

### Error Scenario 1: Font Loading Failure

**Condition**: Font gagal di-load saat splash (network error, file corrupt)
**Response**: Log warning ke console, lanjut tanpa custom font (fallback ke system font)
**Recovery**: `useCachedResources` catch error → tetap setLoadingComplete(true)

### Error Scenario 2: Navigation Replace Failure

**Condition**: `navigation.replace('Home')` gagal karena screen belum registered
**Response**: Fallback ke `navigation.navigate('Home')`
**Recovery**: Pastikan Home screen terdaftar di MainStackNavigation

### Error Scenario 3: Empty Task List

**Condition**: Tidak ada task data (API kosong atau mock kosong)
**Response**: Tampilkan empty state message "Tidak ada tugas hari ini"
**Recovery**: Pull-to-refresh untuk retry fetch

### Error Scenario 4: Invalid Task Status

**Condition**: Task memiliki status yang tidak dikenali
**Response**: Default ke style 'waiting' (gray badge, no special styling)
**Recovery**: Validasi data sebelum render, log warning

## Testing Strategy

### Unit Testing Approach

- Test `getStatusBadgeStyle()` untuk setiap status value
- Test `resolveTaskCardDisplay()` untuk setiap kombinasi status + exceeding
- Test `getActionButtonText()` mapping
- Test TaskCard render untuk setiap status variant
- Test BottomTabNav active/inactive state

### Property-Based Testing Approach

**Property Test Library**: fast-check

- Property: StatusBadge selalu menghasilkan valid colors untuk semua valid status
- Property: TaskCard display logic konsisten (action button ada ↔ status ≠ done)
- Property: Setiap status menghasilkan exactly satu badge style

### Integration Testing Approach

- Test splash → home navigation flow
- Test bottom tab navigation antar screen
- Test TaskCard onActionPress callback

## Performance Considerations

- Splash fade animation menggunakan `useNativeDriver: true` untuk smooth 60fps
- TaskCard list menggunakan ScrollView (jumlah task per hari < 20, tidak perlu FlatList)
- StatusBadge color lookup O(1) via object map
- Fonts sudah di-preload via `useCachedResources` sebelum render

## Dependencies

- `react-native` (Animated API untuk fade transition)
- `@react-navigation/native` + `@react-navigation/native-stack` (navigation)
- `react-native-vector-icons` (icons untuk header, tabs, action buttons)
- `moment` (format tanggal di header Home)
- `expo-font` (font loading)
- `react-native-responsive-fontsize` (RFValue)

## Correctness Properties

*Property adalah karakteristik atau perilaku yang harus selalu benar di semua eksekusi valid dari sistem — secara formal, pernyataan tentang apa yang harus dilakukan sistem.*

### Property 1: Status badge color mapping adalah total function

*For any* valid TaskStatus value, `getStatusBadgeStyle()` SHALL selalu menghasilkan object dengan `backgroundColor`, `color`, dan `label` yang semuanya non-empty string dan valid hex color. Jika custom label disediakan, label tersebut yang digunakan.

**Validates: Requirements 5.2, 5.3, 5.4, 5.5, 5.7**

### Property 2: Action button presence ditentukan oleh status

*For any* Task object, action button ditampilkan jika dan hanya jika `task.status !== 'done'`. Teks action button harus sesuai mapping: waiting='Start Travel', pending='Next Action', repeat='Start Repair'. Status 'done' tidak memiliki action button.

**Validates: Requirements 3.4, 3.5**

### Property 3: Red border eksklusif untuk repeat status

*For any* Task object, left red border ditampilkan jika dan hanya jika `task.status === 'repeat'`. Tidak ada status lain yang memiliki red border.

**Validates: Requirements 3.7**

### Property 4: Exceeding warning hanya tampil saat belum selesai

*For any* Task object dengan `isExceedingTarget = true`, warning "Exceeding Target" ditampilkan jika dan hanya jika `task.status !== 'done'`.

**Validates: Requirements 3.6**

### Property 5: TaskCard display resolution adalah deterministic

*For any* dua Task object dengan field yang identik, `resolveTaskCardDisplay()` SHALL menghasilkan output yang identik (pure function, no side effects).

**Validates: Requirements 3.2, 3.3, 3.4, 3.5, 3.6, 3.7**
