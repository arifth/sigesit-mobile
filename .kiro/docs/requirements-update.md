# Requirements Update — Berdasarkan UI Design Mockup

## Perubahan dari Design Saat Ini

Berdasarkan mockup UI baru, berikut requirements yang perlu ditambahkan/diubah dari implementasi saat ini:

---

## 1. Splash Screen (BARU)

**Saat ini:** Tidak ada splash screen fungsional (langsung ke Login)
**Target:** Splash dengan preload system

### Requirements:
- Background dark navy (#0A1F3E)
- Logo SIGESIT centered
- Text "SYSTEM INITIALIZING" saat loading
- Footer "DIGITAL SERVICE NODE"
- Preload: auth check, profile, fonts
- Durasi: sampai semua preload selesai (max 5 detik)
- Animasi: fade out ke next screen

---

## 2. Login Screen (PERLU UPDATE)

**Saat ini:** userId + password, OTP verification
**Target:** Email + password, OAuth, keep me logged in

### Requirements baru:
- Field: Email Address (bukan userId)
- Password dengan show/hide toggle
- Link "Forgot?" di samping password
- Checkbox "Keep me logged in" (persist session)
- Primary button: "LOGIN TO PORTAL →" (navy, full width)
- OAuth: Google + Microsoft (outlined buttons)
- Footer text: "FIELD TEAM ACCESS ONLY"
- Logo SIGESIT di atas form

### Breaking change:
- Login sekarang pakai email, bukan userId
- Perlu endpoint baru atau modifikasi `/v1/login` untuk accept email

---

## 3. Daily Task Screen (PERLU UPDATE MAJOR)

**Saat ini:** Simple task list dengan status basic
**Target:** Rich task cards dengan response time tracking

### Requirements baru:
- Header: hamburger menu | connectivity indicator | notification bell
- Tanggal hari ini prominent
- Task card per item:
  - Company name (bold)
  - Address
  - Status badge: Waiting (gray), Pending (yellow), Repeat (red), Done (green)
  - Response time: "Target: 2.5h • Remaining: 1.2h"
  - Action button sesuai status:
    - Waiting → "Start Travel"
    - Pending → "Next Action"
    - Repeat → "Start Repair" (red left border indicator)
    - Done → show completed time + response time
- "Exceeding Target" warning (red text) saat response time terlampaui
- FAB: "+ Input New Task" (navy pill, bottom center)
- Bottom navigation: Task | Attendance | Profile (3 tabs)

### Status flow:
```
Waiting → (Start Travel) → Pending → (Arrive + Check-in) → In Progress → (Check-out) → Done
                                                                              ↓
                                                                           Repeat (jika perlu kunjungan ulang)
```

---

## 4. Attendance Screen (PERLU UPDATE MAJOR)

**Saat ini:** Simple check-in/out dengan 2 tombol
**Target:** Full attendance dashboard dengan validation

### Requirements baru:
- Large digital clock (real-time)
- Date display
- Map preview: mini map dengan pin lokasi saat ini
- Location label: "At Customer Location: [Nama Customer]"
- Validation badges (3 indicator):
  - "In Task Area" (green dot) — geofence validated
  - "Selfie Validated" (checkmark) — selfie sudah diambil
  - "GPS Locked" (checkmark) — GPS accuracy OK
- Check In button (navy, large) — tampilkan "--:--" jika belum
- Check Out button (outlined, large) — tampilkan last check-out time
- Attendance History section:
  - Week calendar row (M T W T F S S) dengan dot indicator
  - Green dot: present, Red dot: absent, Blue highlight: today
  - List history: tanggal, lokasi, jam, status badge
- Reliability Streak card:
  - "12 Consecutive Days" (counter)
  - Navy background + trophy icon
  - Gamification element

### New features dari mockup:
- Geofence visual indicator (bukan hanya block, tapi show status)
- Selfie validation sebagai salah satu "gate" check-in
- Reliability streak (gamification)
- Weekly calendar view untuk history

---

## 5. Bottom Navigation (BARU)

**Saat ini:** Tidak ada bottom nav (semua via drawer/stack)
**Target:** Fixed bottom tab navigation

### Requirements:
- 3 tabs: Task | Attendance | Profile
- Icons + labels
- Active state: navy color
- Inactive state: gray
- Badge notification di icon jika ada pending item

---

## 6. Connectivity Indicator (BARU)

**Saat ini:** Tidak ada
**Target:** Real-time connectivity status di header

### Requirements:
- Icon di header menunjukkan online/offline
- Green: connected
- Red/gray: offline (queue mode active)
- Tap untuk lihat pending queue count

---

## 7. Notification Bell (BARU)

**Saat ini:** Tidak ada in-app notification center
**Target:** Notification bell di header

### Requirements:
- Bell icon di header (kanan atas)
- Badge count (unread notifications)
- Tap: buka notification list
- Types: task baru, approval status, reminder

---

## Summary Impact ke Sprint Plan

| Sprint | Impact |
|--------|--------|
| Sprint 1 | Splash screen implementation (dari mockup), offline indicator, geofence visual |
| Sprint 2 | Task card redesign (status badges, response time, action buttons), "+ Input New Task" FAB |
| Sprint 3 | Notification bell, connectivity indicator |
| Sprint 4 | Attendance redesign (clock, map, validation badges, streak), selfie gate |
| Sprint 5 | Login redesign (OAuth, email-based), bottom navigation |

---

## Design Tokens (dari mockup)

```
colors:
  primary: '#0A1F3E'  (navy dark)
  primaryLight: '#1B3A5C'
  accent: '#2563EB'   (blue)
  success: '#10B981'  (green)
  warning: '#F59E0B'  (yellow/orange)
  danger: '#EF4444'   (red)
  bgLight: '#F8FAFC'
  cardBg: '#FFFFFF'
  textPrimary: '#1E293B'
  textSecondary: '#64748B'
  
typography:
  headingFont: 'Poppins-SemiBold'
  bodyFont: 'Poppins-Regular'
  
spacing:
  screenPadding: 16-20
  cardGap: 12-16
  borderRadius: 12
  
components:
  badge: pill (rounded-full), sm padding
  button: full-width, 48px height, rounded-10
  card: white, shadow-sm, rounded-12
  bottomNav: 60px height, 3 tabs
```


---

## 8. Profile Screen (PERLU UPDATE)

**Saat ini:** Simple profile view + edit profile
**Target:** Structured profile hub dengan menu sections

### Requirements baru:
- Profile card:
  - Avatar circular dengan edit overlay (tap → image picker)
  - Full name (bold)
  - Role/title (subtitle gray)
  - ID badge (pill outlined) + Status badge ("Active" blue pill)
- Menu sections dengan icon + chevron:
  - **ACCOUNT SETTINGS:**
    - Personal Info — email, phone, address (edit page)
    - Task Statistics — weekly performance view (KPI)
    - Settings — app preferences & notification settings
  - **SUPPORT:**
    - Help Center
    - Logout (red, confirm dialog)
- App version footer: "SIGESIT v[version]"
- Notification bell di header

### New features dari mockup:
- Status badge (Active/Cuti/Inactive)
- ID display prominent
- Task Statistics shortcut ke KPI
- Settings page (notification preferences, app config)
- Help Center (FAQ/support)
- Version display footer

### Sprint impact:
- Sprint 4: Task Statistics (KPI shortcut)
- Sprint 5: RBAC (role display, status badge Active/Cuti)
- Sprint 1: Profile redesign (UI only, structure)
