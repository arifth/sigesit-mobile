# Dokumen Desain: Structured Logging

## Ringkasan

Fitur Structured Logging menyediakan sistem pencatatan log terstruktur yang menyimpan aktivitas aplikasi ke AsyncStorage pada perangkat Android. Setiap log entry memiliki format konsisten yang mencakup timestamp, level, pesan, dan metadata kontekstual.

Sistem ini dirancang untuk membantu proses debugging dengan menyediakan catatan lengkap aktivitas aplikasi yang dapat di-retrieve atau di-export. Mekanisme log rotation otomatis memastikan penyimpanan lokal tidak tumbuh tanpa batas, sementara integrasi dengan alur aplikasi yang sudah ada (API calls via RTK Query, navigasi, error handling) memungkinkan pencatatan menyeluruh tanpa perubahan signifikan pada kode existing.

## Arsitektur

Sistem structured logging terdiri dari 3 layer utama: Logger Interface (entry point untuk semua logging), Storage Engine (manajemen penyimpanan ke AsyncStorage), dan Maintenance Engine (rotasi dan pembersihan log).

```mermaid
graph TD
    subgraph "Aplikasi Sigesit"
        A[Komponen Screen] --> L[Logger Service]
        B[RTK Query Middleware] --> L
        C[Navigation Listener] --> L
        D[Error Boundary] --> L
    end

    subgraph "Structured Logging Module"
        L --> F[Log Formatter]
        F --> G[Storage Engine]
        G --> H[AsyncStorage]
        G --> I[Rotation Manager]
        I --> H
        G --> J[Export Service]
    end

    style L fill:#4CAF50,color:#fff
    style G fill:#2196F3,color:#fff
    style I fill:#FF9800,color:#fff
```

### Diagram Sequence: Menulis Log Entry

```mermaid
sequenceDiagram
    participant App as Komponen/Middleware
    participant Logger as Logger Service
    participant Formatter as Log Formatter
    participant Storage as Storage Engine
    participant AS as AsyncStorage
    participant Rotation as Rotation Manager

    App->>Logger: log(level, message, context)
    Logger->>Logger: Cek level threshold
    alt Level >= threshold
        Logger->>Formatter: format(level, message, context)
        Formatter-->>Logger: LogEntry (structured)
        Logger->>Storage: write(logEntry)
        Storage->>Storage: Tambah ke buffer
        alt Buffer penuh / interval tercapai
            Storage->>AS: multiSet(buffered entries)
            AS-->>Storage: OK
            Storage->>Rotation: checkRotation()
            alt Total entries > MAX_ENTRIES
                Rotation->>AS: Hapus entries lama
            end
        end
    end
    Logger-->>App: void
```

### Diagram Sequence: Export Log

```mermaid
sequenceDiagram
    participant User as Developer/Tester
    participant Export as Export Service
    participant Storage as Storage Engine
    participant AS as AsyncStorage

    User->>Export: exportLogs(filter?)
    Export->>AS: getAllKeys(prefix: "@log_")
    AS-->>Export: keys[]
    Export->>AS: multiGet(keys)
    AS-->>Export: raw entries[]
    Export->>Export: Parse & filter entries
    Export->>Export: Format sebagai JSON/text
    Export-->>User: Formatted log data
```

## Komponen dan Interface

### Komponen 1: Logger Service

**Tujuan**: Entry point utama untuk semua operasi logging. Menyediakan API sederhana untuk mencatat log di seluruh aplikasi.

**Interface**:
```typescript
interface LoggerService {
  debug(message: string, context?: LogContext): void
  info(message: string, context?: LogContext): void
  warn(message: string, context?: LogContext): void
  error(message: string, context?: LogContext): void
  setLevel(level: LogLevel): void
  getLevel(): LogLevel
}
```

**Tanggung Jawab**:
- Menyediakan method untuk setiap log level (debug, info, warn, error)
- Filtering berdasarkan log level threshold yang dikonfigurasi
- Delegasi ke Log Formatter dan Storage Engine
- Non-blocking — tidak boleh menghambat UI thread

---

### Komponen 2: Log Formatter

**Tujuan**: Membentuk log entry dengan format terstruktur yang konsisten.

**Interface**:
```typescript
interface LogFormatter {
  format(level: LogLevel, message: string, context?: LogContext): LogEntry
}
```

**Tanggung Jawab**:
- Menambahkan timestamp (ISO 8601) secara otomatis
- Meng-attach informasi session (userId, deviceId)
- Menyusun log entry sesuai schema yang ditentukan
- Sanitasi data sensitif dari context

---

### Komponen 3: Storage Engine

**Tujuan**: Mengelola penulisan dan pembacaan log dari/ke AsyncStorage dengan buffering untuk performa.

**Interface**:
```typescript
interface StorageEngine {
  write(entry: LogEntry): Promise<void>
  readAll(): Promise<LogEntry[]>
  readByLevel(level: LogLevel): Promise<LogEntry[]>
  readByDateRange(start: Date, end: Date): Promise<LogEntry[]>
  getCount(): Promise<number>
  clear(): Promise<void>
}
```

**Tanggung Jawab**:
- Buffering log entries di memory sebelum flush ke AsyncStorage
- Batch write untuk mengurangi I/O operations
- Flush otomatis saat buffer penuh atau pada interval tertentu
- Flush saat aplikasi masuk background (AppState listener)

---

### Komponen 4: Rotation Manager

**Tujuan**: Memastikan log storage tidak melebihi batas yang ditentukan dengan menghapus entries lama.

**Interface**:
```typescript
interface RotationManager {
  checkAndRotate(): Promise<void>
  setMaxEntries(max: number): void
  setMaxAge(days: number): void
  getStorageStats(): Promise<StorageStats>
}
```

**Tanggung Jawab**:
- Menghapus log entries yang melebihi batas jumlah maksimum (default: 1000 entries)
- Menghapus log entries yang melebihi batas umur (default: 7 hari)
- Menjalankan rotasi setelah setiap batch write
- Menyediakan statistik penyimpanan

---

### Komponen 5: Export Service

**Tujuan**: Menyediakan mekanisme untuk mengambil dan mengekspor log untuk keperluan debugging.

**Interface**:
```typescript
interface ExportService {
  exportAsJSON(filter?: LogFilter): Promise<string>
  exportAsText(filter?: LogFilter): Promise<string>
  getLogSummary(): Promise<LogSummary>
}
```

**Tanggung Jawab**:
- Mengambil log entries dari storage dengan filter opsional
- Memformat output sebagai JSON atau plain text
- Menyediakan ringkasan (jumlah per level, rentang waktu, ukuran storage)

---

### Komponen 6: RTK Query Log Middleware

**Tujuan**: Middleware Redux yang secara otomatis mencatat semua API calls yang dilakukan melalui RTK Query.

**Interface**:
```typescript
interface LogMiddleware {
  middleware: Middleware
}
```

**Tanggung Jawab**:
- Intercept RTK Query actions (pending, fulfilled, rejected)
- Log request URL, method, status code, dan duration
- Log error details untuk failed requests
- Tidak mengganggu flow normal RTK Query

## Model Data

### LogEntry

```typescript
interface LogEntry {
  id: string              // UUID unik per entry
  timestamp: string       // ISO 8601 format (e.g., "2024-01-15T10:30:00.000Z")
  level: LogLevel         // 'debug' | 'info' | 'warn' | 'error'
  message: string         // Pesan log utama
  context?: LogContext    // Metadata tambahan (opsional)
  session: SessionInfo    // Informasi session saat log dibuat
}
```

**Aturan Validasi**:
- `id` harus unik, format UUID v4
- `timestamp` harus valid ISO 8601
- `level` hanya boleh salah satu dari enum LogLevel
- `message` tidak boleh kosong, maksimum 500 karakter
- `context` opsional, jika ada harus berupa object yang serializable

---

### LogLevel

```typescript
type LogLevel = 'debug' | 'info' | 'warn' | 'error'
```

**Hirarki Level** (dari terendah ke tertinggi):
1. `debug` — Informasi detail untuk debugging (API responses, state changes)
2. `info` — Informasi umum tentang flow aplikasi (navigasi, login)
3. `warn` — Kondisi yang perlu diperhatikan tapi bukan error (retry, fallback)
4. `error` — Error yang terjadi dan mempengaruhi fungsionalitas

---

### LogContext

```typescript
interface LogContext {
  source?: string         // Komponen/module asal log (e.g., "TaskScreen", "AuthService")
  action?: string         // Aksi yang sedang dilakukan (e.g., "fetchTasks", "login")
  data?: Record<string, unknown>  // Data tambahan (harus serializable)
  error?: ErrorInfo       // Detail error jika ada
  duration?: number       // Durasi operasi dalam ms (untuk API calls)
}
```

---

### ErrorInfo

```typescript
interface ErrorInfo {
  name: string            // Nama error (e.g., "TypeError", "NetworkError")
  message: string         // Pesan error
  stack?: string          // Stack trace (hanya di development)
  statusCode?: number     // HTTP status code untuk API errors
}
```

---

### SessionInfo

```typescript
interface SessionInfo {
  userId?: string         // ID user yang sedang login (dari AsyncStorage)
  role?: string           // Role user ('teknisi' | 'customer')
  appVersion: string      // Versi aplikasi
  deviceInfo: string      // Platform + OS version
}
```

---

### LogFilter

```typescript
interface LogFilter {
  level?: LogLevel        // Filter berdasarkan level minimum
  source?: string         // Filter berdasarkan source
  startDate?: Date        // Filter dari tanggal
  endDate?: Date          // Filter sampai tanggal
  search?: string         // Pencarian text di message
}
```

---

### StorageStats

```typescript
interface StorageStats {
  totalEntries: number    // Total jumlah log entries
  entriesByLevel: Record<LogLevel, number>  // Jumlah per level
  oldestEntry?: string    // Timestamp entry tertua
  newestEntry?: string    // Timestamp entry terbaru
  estimatedSize: number   // Estimasi ukuran dalam bytes
}
```

---

### LogConfig

```typescript
interface LogConfig {
  minLevel: LogLevel            // Minimum level yang dicatat (default: 'info' prod, 'debug' dev)
  maxEntries: number            // Maksimum entries disimpan (default: 1000)
  maxAgeDays: number            // Umur maksimum entries dalam hari (default: 7)
  bufferSize: number            // Jumlah entries di buffer sebelum flush (default: 10)
  flushIntervalMs: number       // Interval flush buffer dalam ms (default: 5000)
  storageKeyPrefix: string      // Prefix key di AsyncStorage (default: "@log_")
  includeStackTrace: boolean    // Include stack trace di error (default: __DEV__ only)
}
```

## Strategi Penyimpanan AsyncStorage

### Key Structure

Log entries disimpan dalam batch per jam untuk efisiensi:

```
@log_config          → LogConfig (konfigurasi)
@log_2024-01-15_10   → LogEntry[] (batch per jam)
@log_2024-01-15_11   → LogEntry[]
@log_2024-01-15_12   → LogEntry[]
@log_index           → string[] (daftar semua batch keys, untuk lookup cepat)
```

### Alasan Desain Batch Per Jam:
- Menghindari satu key besar yang lambat di-parse
- Memudahkan rotasi (hapus batch lama sekaligus)
- Efisien untuk query berdasarkan waktu
- Mengurangi jumlah AsyncStorage operations

## Error Handling

### Skenario 1: AsyncStorage Penuh

**Kondisi**: AsyncStorage mencapai batas kapasitas perangkat
**Respons**: Rotation Manager memaksa penghapusan 50% entries tertua
**Recovery**: Logging dilanjutkan setelah ruang tersedia; log warning dicatat

### Skenario 2: Flush Gagal (I/O Error)

**Kondisi**: Penulisan ke AsyncStorage gagal (device issue, permission)
**Respons**: Buffer dipertahankan di memory, retry pada flush berikutnya
**Recovery**: Jika gagal 3x berturut-turut, buffer di-drop dan warning dicatat ke console

### Skenario 3: Data Corrupt

**Kondisi**: JSON parsing gagal saat membaca log entries dari storage
**Respons**: Batch yang corrupt di-skip, warning dicatat
**Recovery**: Batch corrupt dihapus dari index, entry baru tetap ditulis normal

### Skenario 4: App Crash / Kill

**Kondisi**: Aplikasi ditutup paksa sebelum buffer di-flush
**Respons**: Entries di buffer hilang (acceptable loss)
**Recovery**: Pada app start berikutnya, logging dimulai dari fresh state; flush dipicu pada AppState 'background' untuk meminimalisir loss

## Strategi Testing

### Unit Testing

- Test Log Formatter: format output sesuai schema
- Test Rotation Manager: hapus entries sesuai konfigurasi (max entries, max age)
- Test Storage Engine: buffering dan flush behavior
- Test LogLevel filtering: hanya level >= threshold yang dicatat
- Test Export Service: filter dan format output benar

### Property-Based Testing

**Library**: fast-check

- Property: Setiap log entry yang ditulis harus bisa dibaca kembali identik
- Property: Setelah rotation, jumlah entries ≤ maxEntries
- Property: Log entries selalu terurut berdasarkan timestamp
- Property: Filter berdasarkan level hanya mengembalikan entries dengan level ≥ yang diminta

### Integration Testing

- Test middleware logging dengan mock RTK Query actions
- Test flush pada AppState change ke 'background'
- Test full cycle: write → rotation → read → export
- Test concurrent writes tidak menyebabkan data corruption

## Pertimbangan Performa

- **Buffering**: Log entries di-buffer di memory (default 10 entries) sebelum ditulis ke AsyncStorage untuk mengurangi I/O overhead
- **Async Operations**: Semua operasi storage bersifat asynchronous dan non-blocking terhadap UI thread
- **Batch Storage**: Entries disimpan per batch (per jam) sehingga operasi read/write lebih efisien
- **Lazy Loading**: Log hanya dibaca dari storage saat diminta (export/view), bukan di-load ke memory saat app start
- **Throttling**: Rotation check dilakukan maksimal sekali per flush, bukan per entry

## Pertimbangan Keamanan

- **Data Sensitif**: Logger TIDAK boleh mencatat password, token, OTP, atau data PII secara langsung. Context sanitization dilakukan di Formatter
- **Stack Trace**: Hanya disertakan di development build (`__DEV__ === true`)
- **Storage Isolation**: Prefix key `@log_` memisahkan data log dari data aplikasi lainnya di AsyncStorage
- **Export Control**: Fitur export hanya tersedia via developer menu atau debug build

## Integrasi dengan Alur Existing

### RTK Query (API Calls)

Middleware ditambahkan ke store configuration yang sudah ada di `src/store/store.js`:
- Log setiap API request (method, URL, timestamp)
- Log response (status code, duration)
- Log error details untuk rejected queries

### Navigasi

Navigation listener di `src/navigation/index.js`:
- Log setiap screen transition (from → to)
- Log navigation params (tanpa data sensitif)

### Error Handling Global

Error boundary atau global error handler:
- Log unhandled errors dengan stack trace (dev only)
- Log network errors dari RTK Query middleware
- Log warning untuk 401 responses (token expired)

## Dependencies

| Dependency | Status | Tujuan |
|-----------|--------|--------|
| `@react-native-async-storage/async-storage` | Sudah ada | Storage utama untuk log |
| `react-native` (AppState API) | Sudah ada | Detect background/foreground |
| `@reduxjs/toolkit` | Sudah ada | Middleware untuk logging API calls |
| `uuid` atau custom ID generator | Perlu ditambahkan | Generate unique ID per log entry |
