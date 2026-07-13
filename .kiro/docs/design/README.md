# SIGESIT Mobile — UI Design Reference

## Screens

### 1. Splash Screen (`splash-screen.png`)
- Background: dark navy blue (#0A1F3E)
- Logo: SIGESIT icon (white rounded square with blue logo inside)
- Title: "SIGESIT" (bold, white)
- Subtitle: "Integrated Photocopier Repair Information System" (light gray)
- Loading text: "SYSTEM INITIALIZING" (uppercase, spaced, light gray)
- Footer: "DIGITAL SERVICE NODE" (uppercase, with horizontal lines)

### 2. Login Screen (`login-screen.png`)
- Background: light gray/white
- Logo: SIGESIT icon + text at top
- Card: "Service Access" — subtitle: "Log in to manage repair workflows."
- Fields:
  - EMAIL ADDRESS (placeholder: technician@sigesit.com)
  - PASSWORD (with show/hide toggle + "Forgot?" link)
  - Checkbox: "Keep me logged in"
- Button: "LOGIN TO PORTAL →" (dark navy, full width)
- Separator: "VERIFICATION PARTNERS"
- OAuth buttons: GOOGLE | MICROSOFT (outlined)
- Footer: "FIELD TEAM ACCESS ONLY"

### 3. Daily Task Screen (`daily-task-screen.png`)
- Header: hamburger menu | connectivity icon | notification bell
- Title: "Daily Task" + date (Friday, 24 Oct 2023)
- Task cards with status badges:
  - **Waiting** (gray badge): Company name, address, target time, remaining time, "Start Travel" button (navy)
  - **Pending** (yellow badge): Travel time info, "Exceeding Target" warning (red text), "Next Action" button (outlined)
  - **Repeat** (red badge): Red left border, previous visit info, "Start Repair" button (navy)
  - **Done** (green badge): Completed time, response time
- FAB: "+ Input New Task" (navy pill button)
- Bottom nav: Task (active) | Attendance | Profile

### 4. Attendance Screen (`attendance-screen.png`)
- Header: "Field Attendance" | notification | avatar
- Time display: Large digital clock (21:19:08) + date
- Map preview card: location pin + "At Customer Location: PT. Global Tech Solutions"
- Validation badges: "In Task Area" (green) | "Selfie Validated" ✓ | "GPS Locked" ✓
- Action buttons:
  - Check In (navy, large, with icon)
  - Check Out (outlined, large, with icon + last time)
- Attendance History section:
  - Week calendar (M-S) with dots indicator (green = present, red = absent)
  - History list: date, location, time, status badge (PRESENT green / ABSENT red)
- Reliability streak card: "12 Consecutive Days" (navy card with trophy icon)
- Bottom nav: Task | Attendance (active) | Profile

## Design System

### Colors
- Primary (Navy): #0A1F3E / #1B3A5C
- Accent: #2563EB (blue links/icons)
- Success: #10B981 (green badges, validated)
- Warning: #F59E0B (pending)
- Danger: #EF4444 (repeat, exceeding, absent)
- Background: #F8FAFC (light gray)
- Card: #FFFFFF
- Text primary: #1E293B
- Text secondary: #64748B

### Typography
- Headings: Poppins SemiBold
- Body: Poppins Regular
- Badges/Labels: Uppercase, spaced

### Components
- Cards: white, rounded corners (12px), subtle shadow
- Buttons: full width (primary navy), outlined (secondary)
- Badges: pill shape, colored background + matching text
- Bottom navigation: 3 tabs with icons + labels
- Status indicators: colored dots + text

### Layout
- Padding: 16-20px horizontal
- Card spacing: 12-16px vertical
- Bottom nav height: ~60px


### 5. Profile Screen (`profile-screen.png`)
- Header: hamburger menu | "My Profile" title | notification bell
- Profile card (light blue/gray background):
  - Avatar photo (circular, with edit icon/pen overlay)
  - Full name: "Alexander Bennett" (bold, dark)
  - Role/title: "Senior Project Coordinator" (gray)
  - Badges: "ID: TP-8842" (outlined pill) | "Active" (blue pill)
- Section: ACCOUNT SETTINGS
  - Personal Info — "Email, phone, and address" (icon + chevron)
  - Task Statistics — "View your weekly performance" (icon + chevron)
  - Settings — "App preferences & notifications" (icon + chevron)
- Section: SUPPORT
  - Help Center (icon + chevron)
  - Logout (red text, red icon, no chevron)
- Footer: "TaskPro v2.4.0 (Enterprise)" (centered, gray, small)
- Bottom nav: Task | Attendance | Profile (active, blue)

### Profile Screen Components:
- Avatar: 80-100px circular, border, edit overlay (blue pen icon bottom-right)
- Menu items: icon (left, colored circle bg) + title + subtitle + chevron (right)
- Section headers: uppercase, small, gray, left-aligned
- Logout: red color, separated in "SUPPORT" section
- Version info: centered footer text


### 6. Detail Tugas Screen (`detail-task-screen.png`)
- Header: hamburger menu | "SIGESIT" title | notification bell
- Map section (top half): Google Maps view with route markers, location button (top-right), layers button
- Bottom sheet (drag handle at top):
  - "Detail Tugas" title + status badge "Sedang Berjalan" (green dot + outlined pill)
  - Company name: "PT. Global Logistics" (bold, navy)
  - Two info cards side by side:
    - Left card: "TIPE TUGAS" (label uppercase small) + "Perbaikan Mesin Fotokopi" + "Error 501" (red italic)
    - Right card: "ESTIMASI KEDATANGAN" (label uppercase small) + "12 menit" (large, navy/blue) + "0.8 km tersisa" (gray)
  - Machine info row: printer icon + "Canon imageRUNNER 2625i (SN: 8820-X)"
  - Address row: pin icon + "Jl. Sudirman No. 42, 5th Floor, Suite 501"
  - Progress stepper (horizontal): MULAI ✓ → DI JALAN ● (active) → SAMPAI ○ → SELESAI ○
  - "TEKNISI BERTUGAS" section:
    - Avatar + "Andi Saputra" (bold) + "4.8 ★ Teknisi Senior" + phone call button (right)
- Bottom nav: Tugas | Presensi | Profil (Indonesian labels)

### Detail Tugas Components:
- Bottom sheet: white, rounded top corners, drag handle (gray pill centered)
- Info cards: light gray bg (#F8FAFC), rounded, side by side (50/50 width)
- Progress stepper: 4 steps, horizontal, with labels below
  - Completed: blue circle with checkmark
  - Active: blue filled dot
  - Upcoming: empty circle (gray border)
- Teknisi card: avatar (left), name + rating (center), call button (right, outlined circle)
- Status badge: outlined pill with green dot prefix, text "Sedang Berjalan"
