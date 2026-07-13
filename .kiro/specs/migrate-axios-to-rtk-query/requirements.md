# Requirements Document

## Introduction

Dokumen ini mendefinisikan requirements untuk migrasi semua API call langsung (axios) ke RTK Query di aplikasi Sigesit Mobile. Migrasi ini bertujuan untuk menstandarisasi pendekatan state management API, menghilangkan boilerplate Redux Thunk legacy, dan memanfaatkan fitur caching, loading state, dan error handling otomatis dari RTK Query.

## Glossary

- **RTK_Query**: Library data fetching dan caching bawaan dari Redux Toolkit yang menyediakan auto-generated hooks untuk query dan mutation
- **Base_Query**: Konfigurasi dasar untuk semua API request (base URL, headers, auth token) yang didefinisikan di `src/store/service/index.js`
- **Service_File**: File yang mendefinisikan endpoint RTK Query menggunakan pattern `injectEndpoints` di `src/store/useCase/{feature}/{featureName}Service.js`
- **Mutation_Hook**: Auto-generated hook dari RTK Query untuk operasi POST/PUT/DELETE (contoh: `useLoginAsUserMutation`)
- **Query_Hook**: Auto-generated hook dari RTK Query untuk operasi GET (contoh: `useGetProfileQuery`)
- **Legacy_Action**: Redux Thunk action yang melakukan axios call langsung, tersimpan di `src/store/actions/`
- **Legacy_Reducer**: Redux reducer yang menerima dispatch dari Legacy_Action, tersimpan di `src/store/reducers/`
- **Teknisi**: Role field service technician yang mengelola task, absensi, dan performance
- **Customer**: Role klien yang memiliki mesin dan membutuhkan jasa perbaikan
- **AsyncStorage**: Library penyimpanan lokal React Native untuk menyimpan token autentikasi dan role user

## Requirements

### Requirement 1: Konfigurasi Base Query dengan Autentikasi

**User Story:** Sebagai developer, saya ingin Base_Query otomatis menyertakan Bearer token di setiap request terautentikasi, sehingga tidak perlu menambahkan header secara manual di setiap endpoint.

#### Acceptance Criteria

1. THE Base_Query SHALL mengambil token dari AsyncStorage dengan key `user_token` dan menyertakannya sebagai header `Authorization: Bearer {token}` pada setiap request yang memerlukan autentikasi
2. THE Base_Query SHALL menyertakan header `Accept: application/json` pada setiap request
3. WHEN token tidak tersedia di AsyncStorage, THEN THE Base_Query SHALL mengirim request tanpa header Authorization
4. WHEN server merespons dengan status 401 (Unauthorized), THEN THE Base_Query SHALL menghapus token dan role dari AsyncStorage dan mengembalikan error response

### Requirement 2: Service File untuk Domain Autentikasi

**User Story:** Sebagai developer, saya ingin semua endpoint autentikasi (login, register, OTP, logout) didefinisikan dalam satu Service_File, sehingga pengelolaan endpoint terpusat dan konsisten.

#### Acceptance Criteria

1. THE Service_File untuk auth SHALL mendefinisikan endpoint `loginTeknisi` sebagai Mutation_Hook yang mengirim POST ke `/v1/login-id`
2. THE Service_File untuk auth SHALL mendefinisikan endpoint `loginCustomer` sebagai Mutation_Hook yang mengirim POST ke `/v1/login`
3. THE Service_File untuk auth SHALL mendefinisikan endpoint `register` sebagai Mutation_Hook yang mengirim POST ke `/v1/register`
4. THE Service_File untuk auth SHALL mendefinisikan endpoint `verifikasiOTP` sebagai Mutation_Hook yang mengirim POST ke `/v1/verify-email`
5. THE Service_File untuk auth SHALL mendefinisikan endpoint `resendOTP` sebagai Mutation_Hook yang mengirim POST ke `/v1/resend-otp`
6. THE Service_File untuk auth SHALL mendefinisikan endpoint `checkAuth` sebagai Query_Hook yang mengirim GET ke `/v1/check-auth`
7. WHEN login berhasil, THEN THE Mutation_Hook SHALL menyimpan token dan role ke AsyncStorage sebelum mengembalikan response

### Requirement 3: Service File untuk Domain Task Teknisi

**User Story:** Sebagai developer, saya ingin semua endpoint task teknisi didefinisikan dalam satu Service_File, sehingga komponen UI dapat menggunakan hooks untuk mengambil dan memutasi data task.

#### Acceptance Criteria

1. THE Service_File untuk task SHALL mendefinisikan endpoint `getMyTasks` sebagai Query_Hook yang mengirim GET ke `/v1/my-task/technician`
2. THE Service_File untuk task SHALL mendefinisikan endpoint `startTask` sebagai Mutation_Hook yang mengirim POST ke `/v1/task/{id}` dengan data `startTime`
3. THE Service_File untuk task SHALL mendefinisikan endpoint `checkinTask` sebagai Mutation_Hook yang mengirim POST ke `/v1/task/{id}` dengan data checkin
4. THE Service_File untuk task SHALL mendefinisikan endpoint `reportTask` sebagai Mutation_Hook yang mengirim POST ke `/v1/task/{id}` dengan Content-Type `multipart/form-data`
5. THE Service_File untuk task SHALL mendefinisikan endpoint `checkoutTask` sebagai Mutation_Hook yang mengirim POST ke `/v1/task/{id}` dengan Content-Type `multipart/form-data`

### Requirement 4: Service File untuk Domain Absensi

**User Story:** Sebagai developer, saya ingin endpoint absensi (check-in, check-out, history) didefinisikan dalam Service_File, sehingga komponen absensi dapat memanfaatkan loading state dan error handling otomatis dari RTK Query.

#### Acceptance Criteria

1. THE Service_File untuk attendance SHALL mendefinisikan endpoint `checkinAttendance` sebagai Mutation_Hook yang mengirim POST ke `/v1/attendance/in`
2. THE Service_File untuk attendance SHALL mendefinisikan endpoint `checkoutAttendance` sebagai Mutation_Hook yang mengirim POST ke `/v1/attendance/out`
3. THE Service_File untuk attendance SHALL mendefinisikan endpoint `getAttendanceHistory` sebagai Query_Hook yang mengirim GET ke endpoint history absensi

### Requirement 5: Service File untuk Domain Profile

**User Story:** Sebagai developer, saya ingin endpoint profile (get user, update profile) didefinisikan dalam Service_File, sehingga data profile ter-cache dan otomatis ter-refetch saat berubah.

#### Acceptance Criteria

1. THE Service_File untuk profile SHALL mendefinisikan endpoint `getProfile` sebagai Query_Hook yang mengirim GET ke `/v1/user/`
2. THE Service_File untuk profile SHALL mendefinisikan endpoint `updateProfile` sebagai Mutation_Hook yang mengirim POST ke `/v1/user` dengan Content-Type `multipart/form-data` untuk upload foto
3. WHEN `updateProfile` berhasil, THEN THE Service_File SHALL melakukan invalidasi cache `getProfile` agar data terbaru otomatis diambil ulang

### Requirement 6: Service File untuk Domain Performance Teknisi

**User Story:** Sebagai developer, saya ingin endpoint performance didefinisikan dalam Service_File, sehingga data performa teknisi tersedia melalui Query_Hook dengan caching.

#### Acceptance Criteria

1. THE Service_File untuk performance SHALL mendefinisikan endpoint `getPerformance` sebagai Query_Hook yang mengirim GET ke `/v1/peformance`

### Requirement 7: Service File untuk Domain Mesin Customer

**User Story:** Sebagai developer, saya ingin semua endpoint mesin customer didefinisikan dalam Service_File, sehingga list mesin, tambah mesin, dan detail service record tersedia via hooks.

#### Acceptance Criteria

1. THE Service_File untuk mesin SHALL mendefinisikan endpoint `getListMesin` sebagai Query_Hook yang mengirim GET ke `/v1/machine/by?machineId={id}`
2. THE Service_File untuk mesin SHALL mendefinisikan endpoint `postListMesin` sebagai Mutation_Hook yang mengirim POST ke `/v1/machine/{id}` dengan Content-Type `multipart/form-data`
3. THE Service_File untuk mesin SHALL mendefinisikan endpoint `getMesinCategory` sebagai Query_Hook yang mengirim GET ke `/v1/machine-category`
4. THE Service_File untuk mesin SHALL mendefinisikan endpoint `getServiceRecord` sebagai Query_Hook yang mengirim GET ke `/v1/machine/by?id={id}`
5. THE Service_File untuk mesin SHALL mendefinisikan endpoint `postPerbaikan` sebagai Mutation_Hook yang mengirim POST ke `/v1/task` dengan Content-Type `multipart/form-data`
6. THE Service_File untuk mesin SHALL mendefinisikan endpoint `getMyTasksCustomer` sebagai Query_Hook yang mengirim GET ke `/v1/my-task/customer`
7. THE Service_File untuk mesin SHALL mendefinisikan endpoint `getDetailPerbaikan` sebagai Query_Hook yang mengirim GET ke `/v1/task/{id}`

### Requirement 8: Service File untuk Domain Pendukung (Area, Category, Payment)

**User Story:** Sebagai developer, saya ingin endpoint data pendukung (area, category, payment method) didefinisikan dalam Service_File, sehingga data referensi tersedia melalui Query_Hook.

#### Acceptance Criteria

1. THE Service_File untuk data pendukung SHALL mendefinisikan endpoint `getArea` sebagai Query_Hook yang mengirim GET ke `/v1/area`
2. THE Service_File untuk data pendukung SHALL mendefinisikan endpoint `getCustomerCategory` sebagai Query_Hook yang mengirim GET ke `/v1/customer-category`
3. THE Service_File untuk data pendukung SHALL mendefinisikan endpoint `getPaymentMethod` sebagai Query_Hook yang mengirim GET ke `/v1/task/payment-method`
4. THE Service_File untuk data pendukung SHALL mendefinisikan endpoint `sendTransfer` sebagai Mutation_Hook yang mengirim POST ke `/v1/task/{id}` untuk bukti transfer
5. THE Service_File untuk data pendukung SHALL mendefinisikan endpoint `rateTeknisi` sebagai Mutation_Hook yang mengirim POST ke `/v1/task/{id}` untuk penilaian teknisi

### Requirement 9: Migrasi Komponen UI dari Axios ke RTK Query Hooks

**User Story:** Sebagai developer, saya ingin semua komponen halaman yang saat ini menggunakan axios langsung diganti menggunakan RTK Query hooks, sehingga loading state dan error handling terkelola secara konsisten.

#### Acceptance Criteria

1. WHEN komponen halaman memerlukan data dari API, THEN THE komponen SHALL menggunakan Query_Hook dan memanfaatkan properti `isLoading`, `data`, dan `error` dari hook tersebut
2. WHEN komponen halaman melakukan operasi mutasi (create/update/delete), THEN THE komponen SHALL menggunakan Mutation_Hook dan memanfaatkan properti `isLoading` dari hook tersebut
3. WHEN API call gagal, THEN THE komponen SHALL menampilkan error menggunakan `Alert.alert('Peringatan', error.data.message)` sesuai konvensi project
4. WHILE data sedang dimuat, THE komponen SHALL menampilkan `<LoadingComp loading={isLoading} />` sesuai konvensi project
5. THE komponen SHALL menghapus semua import axios dan penggunaan langsung `axios.get` atau `axios.post`

### Requirement 10: Penghapusan Legacy Redux Actions dan Reducers

**User Story:** Sebagai developer, saya ingin menghapus semua Legacy_Action dan Legacy_Reducer yang sudah sepenuhnya digantikan oleh RTK Query, sehingga codebase lebih bersih dan tidak ada dead code.

#### Acceptance Criteria

1. WHEN semua endpoint dalam suatu Legacy_Action sudah ter-migrasi ke Service_File, THEN THE developer SHALL menghapus file Legacy_Action tersebut
2. WHEN semua dispatch dari suatu Legacy_Reducer sudah digantikan oleh RTK Query state, THEN THE developer SHALL menghapus file Legacy_Reducer tersebut
3. WHEN Legacy_Reducer dihapus, THEN THE store.js SHALL menghapus import dan registrasi reducer tersebut dari `configureStore`
4. THE store.js SHALL tetap mempertahankan reducer RTK Query (`Api.reducer`) dan middleware (`Api.middleware`)

### Requirement 11: Konfigurasi Cache Tags untuk Invalidasi Otomatis

**User Story:** Sebagai developer, saya ingin RTK Query menggunakan tag-based cache invalidation, sehingga data otomatis di-refetch setelah mutasi yang relevan.

#### Acceptance Criteria

1. THE Base_Query API SHALL mendefinisikan tagTypes untuk setiap domain: `Profile`, `Tasks`, `Attendance`, `Mesin`, `Performance`
2. WHEN suatu Query_Hook didefinisikan, THEN THE endpoint SHALL menyertakan `providesTags` yang sesuai dengan domain datanya
3. WHEN suatu Mutation_Hook berhasil, THEN THE endpoint SHALL menyertakan `invalidatesTags` yang sesuai agar query terkait otomatis di-refetch
