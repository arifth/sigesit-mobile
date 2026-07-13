# Implementation Plan: Migrasi Axios ke RTK Query

## Overview

Migrasi dilakukan secara incremental per-domain. Urutan dimulai dari fondasi (Base API config), dilanjutkan pembuatan service files, update store, migrasi komponen UI per-fitur, dan diakhiri cleanup legacy code. Setiap task membangun di atas task sebelumnya untuk memastikan tidak ada kode orphan.

## Tasks

- [x] 1. Update konfigurasi Base API dengan prepareHeaders dan 401 handler
  - Modifikasi `src/store/service/index.js`
  - Tambah `prepareHeaders` async yang membaca token dari AsyncStorage
  - Tambah header `Accept: application/json` pada setiap request
  - Bungkus `fetchBaseQuery` dalam `baseQueryWith401Handler` yang mendeteksi response 401 dan menghapus token + role dari AsyncStorage
  - Tambah `tagTypes: ['Profile', 'Tasks', 'Attendance', 'Mesin', 'Performance']`
  - Hapus endpoint placeholder (`getTodos`) yang ada saat ini
  - Verifikasi: file tidak ada error syntax, export `Api` tersedia
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 11.1_

- [ ] 2. Buat Auth Service dan update auth slice
  - [ ] 2.1 Buat file `src/store/useCase/auth/authService.js`
    - Definisikan endpoint: `loginTeknisi`, `loginCustomer`, `register`, `verifikasiOTP`, `resendOTP`, `checkAuth`
    - Implementasi `onQueryStarted` pada endpoint login untuk menyimpan token dan role ke AsyncStorage setelah berhasil
    - Export hooks: `useLoginTeknisiMutation`, `useLoginCustomerMutation`, `useRegisterMutation`, `useVerifikasiOTPMutation`, `useResendOTPMutation`, `useCheckAuthQuery`, `useLazyCheckAuthQuery`
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7_

  - [ ] 2.2 Update `src/store/useCase/auth/auth.js` (auth slice)
    - Pastikan authSlice kompatibel dengan authService baru
    - Hapus logic legacy yang sudah digantikan oleh RTK Query hooks
    - _Requirements: 2.7_

- [ ] 3. Buat Task Service
  - Buat file `src/store/useCase/task/taskService.js`
  - Definisikan endpoint: `getMyTasks` (query, providesTags: Tasks), `startTask`, `checkinTask`, `reportTask`, `checkoutTask` (mutations, invalidatesTags: Tasks)
  - Endpoint `reportTask` dan `checkoutTask` menerima FormData sebagai body
  - Export hooks: `useGetMyTasksQuery`, `useStartTaskMutation`, `useCheckinTaskMutation`, `useReportTaskMutation`, `useCheckoutTaskMutation`
  - Verifikasi: hooks ter-export tanpa error
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [ ] 4. Buat Attendance Service
  - Buat file `src/store/useCase/attendance/attendanceService.js`
  - Definisikan endpoint: `checkinAttendance`, `checkoutAttendance` (mutations, invalidatesTags: Attendance), `getAttendanceHistory` (query, providesTags: Attendance)
  - Export hooks: `useCheckinAttendanceMutation`, `useCheckoutAttendanceMutation`, `useGetAttendanceHistoryQuery`
  - Verifikasi: hooks ter-export tanpa error
  - _Requirements: 4.1, 4.2, 4.3_

- [ ] 5. Buat Profile Service
  - Buat file `src/store/useCase/profile/profileService.js`
  - Definisikan endpoint: `getProfile` (query, providesTags: Profile), `updateProfile` (mutation dengan FormData, invalidatesTags: Profile)
  - Export hooks: `useGetProfileQuery`, `useUpdateProfileMutation`
  - Verifikasi: `updateProfile` invalidates `Profile` tag sehingga `getProfile` otomatis refetch
  - _Requirements: 5.1, 5.2, 5.3_

- [ ] 6. Buat Performance Service
  - Buat file `src/store/useCase/performance/performanceService.js`
  - Definisikan endpoint: `getPerformance` (query, providesTags: Performance)
  - Export hook: `useGetPerformanceQuery`
  - _Requirements: 6.1_

- [ ] 7. Buat Mesin Service
  - Buat file `src/store/useCase/mesin/mesinService.js`
  - Definisikan endpoint: `getListMesin`, `getMesinCategory`, `getServiceRecord`, `getMyTasksCustomer`, `getDetailPerbaikan` (queries), `postListMesin`, `postPerbaikan` (mutations dengan FormData)
  - Set providesTags dan invalidatesTags sesuai tabel di design document
  - Export semua hooks
  - Verifikasi: semua 7 endpoint terdefinisi dan hooks ter-export
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7_

- [ ] 8. Buat Support Service
  - Buat file `src/store/useCase/support/supportService.js`
  - Definisikan endpoint: `getArea`, `getCustomerCategory`, `getPaymentMethod` (queries), `sendTransfer`, `rateTeknisi` (mutations, invalidatesTags: Tasks)
  - Export hooks: `useGetAreaQuery`, `useGetCustomerCategoryQuery`, `useGetPaymentMethodQuery`, `useSendTransferMutation`, `useRateTeknisiMutation`
  - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

- [ ] 9. Update store.js — hapus legacy reducers
  - Modifikasi `src/store/store.js`
  - Hapus import dan registrasi legacy reducers yang sudah digantikan oleh RTK Query (customer reducers, teknisi reducers)
  - Pastikan `Api.reducer` dan `Api.middleware` tetap terdaftar
  - Pertahankan `authReducer` (dataAuth) jika masih digunakan untuk state non-API
  - Tambah `serializableCheck: false` di middleware config
  - Verifikasi: store dapat di-create tanpa error
  - _Requirements: 10.3, 10.4_

- [ ] 10. Checkpoint — Pastikan semua service files dan store config benar
  - Ensure all tests pass, ask the user if questions arise.
  - Jalankan `npx eslint src/store/` untuk memastikan tidak ada error di layer service dan store

- [ ] 11. Migrasi halaman Auth (Login, Register, VerifikasiOTP)
  - [ ] 11.1 Migrasi `src/pages/Auth/Login.jsx`
    - Ganti axios login call dengan `useLoginTeknisiMutation` dan `useLoginCustomerMutation`
    - Gunakan `isLoading` dari hook untuk `<LoadingComp />`
    - Handle error dengan `Alert.alert('Peringatan', err.data?.message)`
    - Hapus import axios, AsyncStorage (untuk token), dan APP_ENV
    - Verifikasi: tidak ada import axios, komponen render tanpa error
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_

  - [ ] 11.2 Migrasi `src/pages/Auth/Register.jsx`
    - Ganti axios register call dengan `useRegisterMutation`
    - Ganti axios getArea dan getCustomerCategory dengan `useGetAreaQuery` dan `useGetCustomerCategoryQuery`
    - Hapus semua import axios dan manual token handling
    - _Requirements: 9.1, 9.2, 9.3, 9.5_

  - [ ] 11.3 Migrasi `src/pages/Auth/VerifikasiOTP.jsx`
    - Ganti axios OTP calls dengan `useVerifikasiOTPMutation` dan `useResendOTPMutation`
    - Hapus import axios
    - _Requirements: 9.1, 9.2, 9.3, 9.5_

- [ ] 12. Migrasi halaman Beranda Teknisi
  - Modifikasi `src/pages/Beranda/index.jsx`
  - Ganti axios profile fetch dengan `useGetProfileQuery`
  - Gunakan `data`, `isLoading`, `error` dari hook
  - Hapus useState untuk loading dan profile data yang sudah di-handle oleh hook
  - Hapus import axios, AsyncStorage (untuk token fetch), APP_ENV
  - Verifikasi: dashboard menampilkan data profil via RTK Query hook
  - _Requirements: 9.1, 9.4, 9.5_

- [ ] 13. Migrasi halaman Checkin/Absensi
  - [ ] 13.1 Migrasi `src/pages/Checkin/index.jsx` (Attendance Check-in/Check-out)
    - Ganti axios checkin/checkout call dengan `useCheckinAttendanceMutation` dan `useCheckoutAttendanceMutation`
    - Gunakan `isLoading` dari mutation hook
    - Hapus import axios dan manual header construction
    - _Requirements: 9.1, 9.2, 9.3, 9.5_

  - [ ] 13.2 Migrasi `src/pages/Checkin/HistoryAbsen.jsx`
    - Ganti axios history fetch dengan `useGetAttendanceHistoryQuery`
    - Hapus useState untuk loading dan data, gunakan hook state langsung
    - _Requirements: 9.1, 9.4, 9.5_

- [ ] 14. Migrasi halaman Task (Detail, Maps, SendData, Checkout)
  - [ ] 14.1 Migrasi `src/pages/Task/index.jsx` (Task List)
    - Ganti axios getMyTasks dengan `useGetMyTasksQuery`
    - Hapus useEffect fetch dan manual loading state
    - _Requirements: 9.1, 9.4, 9.5_

  - [ ] 14.2 Migrasi `src/pages/Task/DetailTask.jsx`
    - Ganti axios startTask dengan `useStartTaskMutation`
    - Ganti axios checkinTask dengan `useCheckinTaskMutation`
    - Gunakan `isLoading` dari mutation hooks
    - _Requirements: 9.1, 9.2, 9.5_

  - [ ] 14.3 Migrasi `src/pages/Task/Maps.jsx`
    - Ganti axios call (jika ada) dengan RTK Query hook yang sesuai
    - _Requirements: 9.5_

  - [ ] 14.4 Migrasi `src/pages/Task/SendDataAbsen.jsx`
    - Ganti axios reportTask dengan `useReportTaskMutation`
    - Pass FormData langsung ke mutation
    - _Requirements: 9.2, 9.5_

  - [ ] 14.5 Migrasi `src/pages/Task/AbsenCheckout.jsx`
    - Ganti axios checkoutTask dengan `useCheckoutTaskMutation`
    - Pass FormData langsung ke mutation
    - _Requirements: 9.2, 9.5_

- [ ] 15. Migrasi halaman Profile
  - [ ] 15.1 Migrasi `src/pages/Profile/index.jsx`
    - Ganti axios getProfile dengan `useGetProfileQuery`
    - Hapus useEffect fetch manual
    - _Requirements: 9.1, 9.4, 9.5_

  - [ ] 15.2 Migrasi `src/pages/Profile/EditProfile.jsx`
    - Ganti axios updateProfile dengan `useUpdateProfileMutation`
    - Gunakan `isLoading` dari mutation, handle error dengan try/catch + unwrap
    - _Requirements: 9.2, 9.3, 9.5_

- [ ] 16. Migrasi halaman Performance
  - Modifikasi `src/pages/Performance/index.jsx`
  - Ganti axios getPerformance dengan `useGetPerformanceQuery`
  - Hapus manual fetch logic
  - _Requirements: 9.1, 9.4, 9.5_

- [ ] 17. Migrasi halaman Client (Customer)
  - [ ] 17.1 Migrasi `src/pages/Client/Beranda/index.jsx`
    - Ganti axios profile/data fetch dengan hooks yang sesuai (`useGetProfileQuery`, dll)
    - _Requirements: 9.1, 9.4, 9.5_

  - [ ] 17.2 Migrasi `src/pages/Client/ListMesin/` (list, detail, history)
    - Ganti axios getListMesin dengan `useGetListMesinQuery`
    - Ganti axios getServiceRecord dengan `useGetServiceRecordQuery`
    - _Requirements: 9.1, 9.4, 9.5_

  - [ ] 17.3 Migrasi `src/pages/Client/ScanAddMesin/`
    - Ganti axios postListMesin dengan `usePostListMesinMutation`
    - Ganti axios getMesinCategory dengan `useGetMesinCategoryQuery`
    - _Requirements: 9.1, 9.2, 9.5_

  - [ ] 17.4 Migrasi `src/pages/Client/Perbaikan/` (list, tambah, detail)
    - Ganti axios getMyTasksCustomer dengan `useGetMyTasksCustomerQuery`
    - Ganti axios postPerbaikan dengan `usePostPerbaikanMutation`
    - Ganti axios getDetailPerbaikan dengan `useGetDetailPerbaikanQuery`
    - Ganti axios getPaymentMethod dengan `useGetPaymentMethodQuery`
    - _Requirements: 9.1, 9.2, 9.4, 9.5_

  - [ ] 17.5 Migrasi `src/pages/Client/Penilaian/`
    - Ganti axios rateTeknisi dengan `useRateTeknisiMutation`
    - _Requirements: 9.2, 9.5_

  - [ ] 17.6 Migrasi `src/pages/Client/BuktiTransfer/`
    - Ganti axios sendTransfer dengan `useSendTransferMutation`
    - _Requirements: 9.2, 9.5_

- [ ] 18. Checkpoint — Pastikan semua halaman berfungsi tanpa axios
  - Ensure all tests pass, ask the user if questions arise.
  - Jalankan `npx eslint src/pages/` — tidak boleh ada import axios tersisa di halaman yang sudah dimigrasi
  - Jalankan `npx jest` untuk memastikan tidak ada test yang broken

- [ ] 19. Migrasi Navigation auth check
  - Modifikasi `src/navigation/index.js`
  - Ganti axios checkAuth dengan `useLazyCheckAuthQuery` dari authService
  - Gunakan `triggerCheckAuth().unwrap()` dalam useEffect bootstrap
  - Handle error: hapus token + role, set route ke Login
  - Hapus import axios, APP_ENV untuk auth check
  - Verifikasi: navigasi berdasarkan role tetap berfungsi (customer → Client, teknisi → MainHome)
  - _Requirements: 9.1, 9.5_

- [ ] 20. Cleanup — Hapus legacy action dan reducer files
  - [ ] 20.1 Hapus file legacy actions teknisi
    - Hapus `src/store/actions/teknisi/` — semua file action yang endpointnya sudah dimigrasi
    - _Requirements: 10.1_

  - [ ] 20.2 Hapus file legacy reducers teknisi
    - Hapus `src/store/reducers/teknisi/` — semua reducer yang sudah digantikan RTK Query
    - _Requirements: 10.2_

  - [ ] 20.3 Hapus file legacy actions customer
    - Hapus `src/store/actions/customer/` — semua file action yang endpointnya sudah dimigrasi
    - _Requirements: 10.1_

  - [ ] 20.4 Hapus file legacy reducers customer
    - Hapus `src/store/reducers/customers/` — semua reducer yang sudah digantikan RTK Query
    - _Requirements: 10.2_

  - [ ] 20.5 Final update `src/store/store.js`
    - Hapus semua import legacy reducers yang sudah dihapus
    - Pastikan hanya `Api.reducer` dan `dataAuth` (jika masih diperlukan) yang tersisa
    - Verifikasi: store config clean tanpa dead imports
    - _Requirements: 10.3, 10.4_

- [ ] 21. Final checkpoint — Validasi keseluruhan migrasi
  - Ensure all tests pass, ask the user if questions arise.
  - Jalankan `npx eslint .` — pastikan tidak ada error
  - Jalankan `npx jest` — pastikan semua test pass
  - Grep seluruh `src/pages/` dan `src/navigation/` untuk memastikan tidak ada `import axios` tersisa
  - Verifikasi `src/store/service/index.js` memiliki tagTypes lengkap
  - Verifikasi semua service files ter-import dan endpoint terdaftar

## Task Dependency Graph

```json
{
  "waves": [
    {
      "name": "Wave 1 - Foundation",
      "tasks": ["1"],
      "description": "Setup base API configuration dengan prepareHeaders dan 401 handler"
    },
    {
      "name": "Wave 2 - Service Files",
      "tasks": ["2", "3", "4", "5", "6", "7", "8"],
      "description": "Buat semua service files (dapat dikerjakan paralel setelah Wave 1)"
    },
    {
      "name": "Wave 3 - Store Update",
      "tasks": ["9", "10"],
      "description": "Update store.js dan checkpoint validasi service layer"
    },
    {
      "name": "Wave 4 - UI Migrations",
      "tasks": ["11", "12", "13", "14", "15", "16", "17", "18"],
      "description": "Migrasi semua komponen UI dari axios ke RTK Query hooks"
    },
    {
      "name": "Wave 5 - Navigation & Cleanup",
      "tasks": ["19", "20", "21"],
      "description": "Migrasi navigation auth check dan hapus legacy code"
    }
  ]
}
```

## Notes

- Setiap task referensi requirements spesifik untuk traceability
- Migrasi UI (task 11-19) bisa dikerjakan setelah semua service files siap (task 1-9)
- Urutan migrasi UI mengikuti dependency: Auth → Beranda → fitur lainnya
- Socket.IO integration (`src/store/actions/socket/`) TIDAK termasuk dalam scope migrasi ini
- Checkpoints (task 10, 18, 21) adalah titik validasi — jangan lanjut jika ada error
