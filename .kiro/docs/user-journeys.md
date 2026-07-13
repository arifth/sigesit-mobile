# User Journeys — SIGESIT Mobile

## UI Design Reference

Lihat `.kiro/docs/design/README.md` untuk detail screen specifications.

**Key Screens:**
- Splash: Dark navy, logo centered, "SYSTEM INITIALIZING" + preload auth/profile
- Login: Email + Password, OAuth (Google/Microsoft), "Keep me logged in"
- Daily Task: Cards per task with status (Waiting/Pending/Repeat/Done), response time, "+ Input New Task" FAB
- Attendance: GPS map, geofence validation badges, Check In/Out buttons, weekly calendar history, reliability streak

## Roles

- **Teknisi (Deni)** — Field service technician
- **Customer (Pak Ahmad)** — Pemilik mesin fotocopy
- **Manager/SPV (Bu Rina)** — Supervisor yang assign task
- **Admin** — Buat task, monitor dashboard

---

## Skenario 1: Daily Task Flow — Teknisi Deni

### Konteks
Pagi hari, Deni meeting dengan SPV Bu Rina. Dapat 3 task hari ini: Customer A, B, C.

### Journey

1. **Login & Morning Briefing**
   - Deni buka app → splash screen (preload auth + profile)
   - Masuk ke Beranda → lihat Daily Task list (3 task)
   - Push notif sudah masuk semalam: "3 task baru untuk hari ini"

2. **Perjalanan ke Customer A**
   - Deni tap task Customer A → Detail Task (alamat, maps, mesin info)
   - Tap "Start Task" → response time timer mulai (target 2.5 jam)
   - WebSocket emit lokasi setiap 15 detik
   - Customer A bisa lihat tracking Deni (polling 10s)

3. **Check-in di Customer A**
   - Sampai di lokasi → tap "Check In"
   - System validasi GPS: radius ≤ 200m dari lokasi Customer A ✅
   - Selfie wajib → kamera ambil foto
   - Check-in tercatat: waktu + koordinat + foto

4. **Mengerjakan Service**
   - Deni service mesin fotocopy
   - Status task: "In Progress"

5. **Check-out dari Customer A**
   - Selesai → tap "Check Out"
   - Selfie wajib
   - Upload foto hasil pekerjaan
   - Isi catatan/report singkat
   - Task status → "Done (Pending Approval)"

6. **Lanjut ke Customer B**
   - Tap task Customer B → "Start Task"
   - Push notif ke Customer B: "Teknisi Deni dalam perjalanan"
   - Customer B bisa tracking posisi Deni

7. **Repeat** untuk Customer C

### Edge Cases
- GPS di luar radius → "Anda belum di lokasi customer, tidak bisa check-in"
- No signal di luar kota → check-in disimpan offline, sync saat ada sinyal
- Response time > 2.5 jam → local notif: "Response time hampir habis!"

---

## Skenario 2: Customer Request Service — Pak Ahmad

### Konteks
Mesin fotocopy Pak Ahmad rusak. Perlu panggil teknisi.

### Journey

1. **Open App & Call Service**
   - Pak Ahmad buka app → login sebagai Customer
   - Tap "Call Service" (ikon darurat)
   - Form muncul: pre-filled nama + ID pelanggan (8 digit)

2. **Isi Form Laporan Gangguan**
   - Alamat: auto-fill dari profil + share location
   - Deskripsi gangguan: "Mesin sering paper jam, suara berisik"
   - Upload foto mesin (opsional)
   - Submit

3. **Menunggu Assignment**
   - Push notif ke Admin/Manager: "Request service baru dari Pak Ahmad"
   - Manager assign ke Deni
   - Push notif ke Pak Ahmad: "Teknisi Deni ditugaskan, estimasi 2.5 jam"

4. **Tracking Teknisi**
   - Pak Ahmad buka screen Tracking
   - Polling 10s: lihat posisi Deni di maps
   - Status update: "Dalam perjalanan" → "Sampai di lokasi"

5. **Service Selesai**
   - Push notif: "Service selesai"
   - Pak Ahmad beri rating + review untuk Deni
   - Lihat Machine History: tanggal service, teknisi, deskripsi kerja

---

## Skenario 3: Teknisi Buat Task Sendiri — Deni di Luar Kota

### Konteks
Deni sedang service di Customer B (luar kota). Teman Customer B minta tolong service juga, tapi task belum di-input sistem.

### Journey

1. **Request di Lapangan**
   - Deni selesai di Customer B
   - Teman Customer B bilang: "Mesin saya juga bermasalah"

2. **Buat Task Baru**
   - Deni tap "Tambah Task" di app
   - Isi: nama customer baru, alamat, deskripsi gangguan
   - Share location saat ini
   - Submit → task status "Pending Approval"

3. **Approval Manager**
   - Push notif ke Bu Rina: "Deni request task baru: [detail]"
   - Bu Rina approve via app (signature digital)
   - Push notif ke Deni: "Task diapprove, silakan kerjakan"

4. **Eksekusi**
   - Deni start task → check-in → service → check-out
   - Normal flow seperti Skenario 1

---

## Skenario 4: Manager Monitoring & Approval — Bu Rina

### Konteks
Bu Rina pantau semua teknisi dari app. Ada task yang perlu di-approve.

### Journey

1. **Morning: Assign Task**
   - Login → Dashboard: jumlah task hari ini, teknisi available
   - Lihat siapa yang cuti (flag hitam → tidak muncul di assignment pool)
   - Assign 3 task ke Deni, 2 ke Budi, 2 ke Eko
   - Push notif ke masing-masing teknisi

2. **Midday: Monitor**
   - Dashboard: progress real-time
   - Deni: 2 done, 1 in progress
   - Budi: 1 done, 1 pending (response time hampir habis)
   - Reminder auto ke Budi: "Task belum selesai"

3. **Approve Report**
   - Deni submit report dengan foto
   - Push notif ke Bu Rina: "Report task dari Deni perlu approval"
   - Review: foto, waktu, catatan → Approve (signature digital)
   - Task status: "Done (Approved)"

4. **End of Day: KPI Review**
   - Lihat leaderboard: Deni #1 (3 task, avg response 1.8 jam)
   - Performance summary per teknisi

---

## Skenario 5: Offline Mode — Deni di Area Tanpa Sinyal

### Konteks
Deni service di pelosok, sinyal hilang.

### Journey

1. **Tiba di Lokasi (no signal)**
   - App detect: offline indicator muncul
   - Tap "Check In" → tersimpan di AsyncStorage (timestamp + GPS dari cache terakhir)
   - Selfie tetap bisa → foto disimpan lokal

2. **Service (offline)**
   - Kerjakan seperti biasa
   - Semua action di-queue lokal

3. **Check Out (still offline)**
   - Tap "Check Out" → tersimpan lokal
   - Upload foto → queued

4. **Sinyal Kembali**
   - App detect reconnect → auto-sync semua queue
   - Check-in, check-out, foto dikirim ke server
   - Push notif ke Manager: "Sync data dari Deni (3 events)"
   - WebSocket reconnect → resume location emit

---

## Skenario 6: Geofencing Block — Deni Coba Check-in di Tempat Salah

### Konteks
Deni assigned ke Customer A tapi coba check-in di warung dekat situ.

### Journey

1. **Deni di warung (300m dari Customer A)**
   - Tap "Check In"
   - System hitung jarak: GPS saat ini ↔ koordinat Customer A = 300m
   - Radius threshold: 200m
   - **BLOCKED:** "Anda belum di lokasi Customer A. Jarak: 300m (max 200m)"

2. **Deni jalan ke Customer A (masuk radius)**
   - GPS update → jarak 150m
   - Tap "Check In" → ✅ Berhasil

---

## Skenario 7: Response Time Exceeded

### Konteks
Deni macet di jalan, response time target 2.5 jam hampir habis.

### Journey

1. **Timer berjalan**
   - Task assigned jam 08:00, target check-in sebelum 10:30
   - Jam 10:00 → local notif: "30 menit lagi response time habis"
   - Jam 10:20 → local notif: "10 menit lagi!"

2. **Exceeded**
   - Jam 10:35 → Deni belum check-in
   - Status task: flag "Response Time Exceeded"
   - Push notif ke Manager: "Deni melebihi response time di Customer A"
   - KPI Deni: response time di task ini tercatat 2.58 jam (merah)

3. **Tetap bisa check-in**
   - Deni akhirnya sampai jam 10:40 → check-in tetap bisa
   - Tapi tercatat sebagai "late arrival"

---

## Skenario 8: Cuti Teknisi

### Konteks
Budi mau cuti 3 hari.

### Journey

1. **Request Cuti**
   - Budi buka Profile → tap "Ajukan Cuti"
   - Pilih tanggal: 15-17 Juli
   - Submit

2. **Manager Approve**
   - Bu Rina dapat notif → approve cuti Budi
   - Budi ditandai "cuti" (flag hitam)

3. **Impact**
   - Tanggal 15-17: Budi TIDAK muncul di assignment pool
   - Manager tidak bisa assign task ke Budi
   - Di dashboard: Budi tampil dengan badge "Cuti"

---

# UML Diagrams

## Use Case Diagram

```mermaid
graph TD
    subgraph "Teknisi"
        T1[Login/Auth]
        T2[Lihat Daily Task]
        T3[Start Task]
        T4[Check-in GPS + Selfie]
        T5[Check-out + Report]
        T6[Buat Task Baru]
        T7[Lihat KPI/Performance]
        T8[Ajukan Cuti]
    end

    subgraph "Customer"
        C1[Login/Auth]
        C2[Call Service - Form Gangguan]
        C3[Tracking Teknisi]
        C4[Rating Teknisi]
        C5[Machine History]
    end

    subgraph "Manager"
        M1[Assign Task ke Teknisi]
        M2[Monitor Tracking Real-time]
        M3[Approve Report + Signature]
        M4[Approve Cuti]
        M5[Lihat KPI Dashboard]
    end

    subgraph "System"
        S1[Push Notification]
        S2[Geofencing Validation]
        S3[Offline Queue Sync]
        S4[Response Time Timer]
        S5[WebSocket Location Emit]
        S6[Polling Location Fetch]
    end
```

## Sequence Diagram: Task Assignment → Service Complete

```mermaid
sequenceDiagram
    participant M as Manager
    participant SRV as Server
    participant PN as Push Notif (Expo)
    participant T as Teknisi (Deni)
    participant WS as WebSocket
    participant C as Customer

    M->>SRV: Assign task ke Deni (POST /task/assign)
    SRV->>PN: Push "Task baru" ke Deni
    PN->>T: 🔔 "Task baru: Customer A"
    
    T->>SRV: Start task (POST /task/:id/start)
    SRV->>PN: Push "Teknisi dalam perjalanan" ke Customer
    PN->>C: 🔔 "Teknisi Deni sedang menuju lokasi Anda"
    
    loop Setiap 15 detik
        T->>WS: emit('updateLocation', {lat, lng})
        WS->>SRV: Store latest position
    end
    
    loop Customer polling 10s
        C->>SRV: GET /task/:id/tracking
        SRV-->>C: {lat, lng, eta}
    end
    
    Note over T: Sampai di lokasi customer
    T->>SRV: Check-in (POST /attendance/in) + selfie + GPS
    SRV->>SRV: Validate geofence (radius ≤ 200m)
    SRV-->>T: ✅ Check-in valid
    
    Note over T: Service mesin...
    
    T->>SRV: Check-out (POST /attendance/out) + selfie + report + foto
    SRV->>PN: Push "Service selesai" ke Customer
    PN->>C: 🔔 "Service selesai, silakan rating"
    SRV->>PN: Push "Report perlu approval" ke Manager
    PN->>M: 🔔 "Report dari Deni perlu review"
    
    M->>SRV: Approve + signature digital
    SRV-->>T: Task status: "Approved"
```

## Sequence Diagram: Offline Mode

```mermaid
sequenceDiagram
    participant T as Teknisi
    participant APP as App (Local)
    participant Q as Offline Queue (AsyncStorage)
    participant SRV as Server

    Note over T,SRV: ❌ No Signal
    
    T->>APP: Check-in
    APP->>APP: Detect offline
    APP->>Q: Store {type: 'checkin', timestamp, gps, selfie}
    APP-->>T: ✅ "Check-in tersimpan (offline)"
    
    T->>APP: Check-out + foto
    APP->>Q: Store {type: 'checkout', timestamp, photo}
    APP-->>T: ✅ "Check-out tersimpan (offline)"
    
    Note over T,SRV: ✅ Signal restored
    
    APP->>APP: Detect online
    APP->>Q: Read all queued events
    Q-->>APP: [{checkin}, {checkout}]
    APP->>SRV: POST /sync (batch upload)
    SRV-->>APP: ✅ Synced
    APP->>Q: Clear queue
    APP-->>T: "Data berhasil di-sync (2 events)"
```

## Sequence Diagram: Geofencing Check-in

```mermaid
sequenceDiagram
    participant T as Teknisi
    participant APP as App
    participant GPS as GPS Service
    participant SRV as Server

    T->>APP: Tap "Check In"
    APP->>GPS: getCurrentPosition()
    GPS-->>APP: {lat: -6.200, lng: 106.845}
    
    APP->>SRV: POST /attendance/in {lat, lng, taskId}
    SRV->>SRV: Calculate distance(teknisi_pos, customer_pos)
    
    alt Distance ≤ 200m
        SRV-->>APP: ✅ {status: 'success', distance: 150}
        APP-->>T: "Check-in berhasil"
    else Distance > 200m
        SRV-->>APP: ❌ {status: 'rejected', distance: 350, maxRadius: 200}
        APP-->>T: "Anda belum di lokasi customer (350m, max 200m)"
    end
```

## Sequence Diagram: Customer Call Service

```mermaid
sequenceDiagram
    participant C as Customer
    participant APP as App
    participant SRV as Server
    participant PN as Push Notif
    participant M as Manager

    C->>APP: Tap "Call Service"
    APP->>APP: Pre-fill nama + ID pelanggan
    APP->>C: Form gangguan (alamat, deskripsi, foto)
    
    C->>APP: Submit form + share location
    APP->>SRV: POST /service-request {customerId, location, description, photo}
    SRV-->>APP: ✅ Request ID: #12345
    
    SRV->>PN: Push ke Manager "Service request baru"
    PN->>M: 🔔 "Pak Ahmad request service: paper jam"
    
    M->>SRV: Assign ke Deni (POST /task/assign)
    SRV->>PN: Push ke Customer "Teknisi ditugaskan"
    PN->>C: 🔔 "Teknisi Deni ditugaskan, estimasi 2.5 jam"
```

## State Diagram: Task Status

```mermaid
stateDiagram-v2
    [*] --> Assigned: Manager assign
    Assigned --> InProgress: Teknisi "Start Task"
    InProgress --> CheckedIn: Check-in di lokasi
    CheckedIn --> Working: Mulai service
    Working --> CheckedOut: Check-out + report
    CheckedOut --> PendingApproval: Submit report
    PendingApproval --> Approved: Manager approve + signature
    PendingApproval --> Rejected: Manager reject
    Rejected --> InProgress: Teknisi revise
    Approved --> [*]
    
    Assigned --> Pending: Menunggu (belum dimulai)
    Pending --> InProgress: Teknisi start
    
    InProgress --> Repeat: Perlu kunjungan ulang
    Repeat --> Assigned: Re-assign
```

## Activity Diagram: Response Time Flow

```mermaid
flowchart TD
    A[Task Assigned] --> B[Timer Start: 2.5 jam]
    B --> C{Waktu tersisa}
    
    C -->|> 30 menit| D[Normal — no action]
    D --> C
    
    C -->|≤ 30 menit| E[Local Notif: 30 menit lagi]
    E --> F{Check-in?}
    
    F -->|Ya| G[✅ Response Time OK]
    G --> H[Record: within target]
    
    F -->|Belum| I{≤ 10 menit?}
    I -->|Ya| J[Local Notif: 10 menit lagi!]
    J --> K{Check-in?}
    
    K -->|Ya| G
    K -->|Timer habis| L[⚠️ Response Time Exceeded]
    L --> M[Push Notif ke Manager]
    L --> N[Flag di KPI: late arrival]
    L --> O[Teknisi tetap bisa check-in]
```
