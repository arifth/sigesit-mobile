# Dokumen Desain: Migrasi Axios ke RTK Query

## Overview

Dokumen ini menjelaskan desain teknis untuk migrasi semua API call berbasis axios ke RTK Query di aplikasi Sigesit Mobile. Pendekatan yang digunakan adalah **incremental migration** — memigrasikan per-domain (auth, task, profile, dll) tanpa memecah fungsionalitas yang ada.

Arsitektur target:
- Satu `createApi` instance di `src/store/service/index.js` dengan `prepareHeaders` async untuk injeksi Bearer token
- Setiap domain memiliki Service File yang menggunakan `Api.injectEndpoints()`
- Komponen UI beralih dari pattern `useState + useEffect + axios` ke RTK Query hooks
- Cache invalidation berbasis `tagTypes` untuk auto-refetch setelah mutasi

## Architecture

```mermaid
graph TB
    subgraph "Komponen UI"
        A[Pages/Screens]
    end

    subgraph "RTK Query Layer"
        B[Api - Base createApi]
        C[authService.js]
        D[taskService.js]
        E[attendanceService.js]
        F[profileService.js]
        G[performanceService.js]
        H[mesinService.js]
        I[supportService.js]
    end

    subgraph "Store"
        J[store.js - configureStore]
    end

    subgraph "External"
        K[AsyncStorage - Token & Role]
        L[Backend API - APP_ENV]
    end

    A -->|useXxxQuery / useXxxMutation| C
    A -->|useXxxQuery / useXxxMutation| D
    A -->|useXxxQuery / useXxxMutation| E
    A -->|useXxxQuery / useXxxMutation| F
    A -->|useXxxQuery / useXxxMutation| G
    A -->|useXxxQuery / useXxxMutation| H
    A -->|useXxxQuery / useXxxMutation| I

    C --> B
    D --> B
    E --> B
    F --> B
    G --> B
    H --> B
    I --> B

    B -->|prepareHeaders async| K
    B -->|fetchBaseQuery| L
    B --> J
```

### Alur Data Request

```mermaid
sequenceDiagram
    participant UI as Komponen UI
    participant Hook as RTK Query Hook
    participant BQ as Base Query (prepareHeaders)
    participant AS as AsyncStorage
    participant API as Backend API

    UI->>Hook: useGetProfileQuery() / useMutationHook()
    Hook->>BQ: Trigger request
    BQ->>AS: await getItem('user_token')
    AS-->>BQ: token (or null)
    BQ->>BQ: Set Authorization header
    BQ->>API: HTTP Request dengan headers
    API-->>BQ: Response
    BQ-->>Hook: Response data / error
    Hook-->>UI: { data, isLoading, error }
```

## Components and Interfaces

### 1. Base API Configuration (`src/store/service/index.js`)

File ini menjadi fondasi seluruh RTK Query. Perubahan utama dari versi saat ini:
- Tambah `prepareHeaders` async untuk inject token dari AsyncStorage
- Tambah `tagTypes` untuk cache invalidation
- Hapus endpoint placeholder (`getTodos`)

```javascript
import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {APP_ENV} from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const Api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: APP_ENV,
    prepareHeaders: async (headers) => {
      const token = await AsyncStorage.getItem('user_token');
      headers.set('Accept', 'application/json');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Profile', 'Tasks', 'Attendance', 'Mesin', 'Performance'],
  endpoints: () => ({}),
});
```

**Keputusan Desain**: `fetchBaseQuery` mendukung `prepareHeaders` async secara native (return Promise), sehingga tidak perlu custom `baseQuery` atau `queryFn` khusus untuk membaca AsyncStorage.

### 2. Custom Base Query dengan 401 Handling

Untuk menangani response 401 (Unauthorized) secara global, kita membungkus `fetchBaseQuery` dalam custom base query:

```javascript
import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {APP_ENV} from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';

const baseQuery = fetchBaseQuery({
  baseUrl: APP_ENV,
  prepareHeaders: async (headers) => {
    const token = await AsyncStorage.getItem('user_token');
    headers.set('Accept', 'application/json');
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWith401Handler = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    await AsyncStorage.removeItem('user_token');
    await AsyncStorage.removeItem('role');
    // Error akan di-handle oleh komponen UI untuk navigasi ke Login
  }

  return result;
};

export const Api = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWith401Handler,
  tagTypes: ['Profile', 'Tasks', 'Attendance', 'Mesin', 'Performance'],
  endpoints: () => ({}),
});
```

### 3. Service Files (injectEndpoints Pattern)

Setiap domain memiliki Service File sendiri yang menggunakan `Api.injectEndpoints()`.

#### 3.1 Auth Service (`src/store/useCase/auth/authService.js`)

```javascript
import {Api} from '../../service';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthService = Api.injectEndpoints({
  endpoints: builder => ({
    loginTeknisi: builder.mutation({
      query: (payload) => ({
        url: '/v1/login-id',
        method: 'POST',
        body: payload,
      }),
      async onQueryStarted(arg, {queryFulfilled}) {
        const {data} = await queryFulfilled;
        await AsyncStorage.setItem('user_token', data.data.token);
        await AsyncStorage.setItem('role', data.data.role);
      },
    }),
    loginCustomer: builder.mutation({
      query: (payload) => ({
        url: '/v1/login',
        method: 'POST',
        body: payload,
      }),
      async onQueryStarted(arg, {queryFulfilled}) {
        const {data} = await queryFulfilled;
        await AsyncStorage.setItem('user_token', data.data.token);
        await AsyncStorage.setItem('role', data.data.role);
      },
    }),
    register: builder.mutation({
      query: (payload) => ({
        url: '/v1/register',
        method: 'POST',
        body: payload,
      }),
    }),
    verifikasiOTP: builder.mutation({
      query: (payload) => ({
        url: '/v1/verify-email',
        method: 'POST',
        body: payload,
      }),
    }),
    resendOTP: builder.mutation({
      query: (payload) => ({
        url: '/v1/resend-otp',
        method: 'POST',
        body: payload,
      }),
    }),
    checkAuth: builder.query({
      query: () => '/v1/check-auth',
    }),
  }),
});

export const {
  useLoginTeknisiMutation,
  useLoginCustomerMutation,
  useRegisterMutation,
  useVerifikasiOTPMutation,
  useResendOTPMutation,
  useCheckAuthQuery,
  useLazyCheckAuthQuery,
} = AuthService;
```

**Keputusan Desain**: Menggunakan `onQueryStarted` + `queryFulfilled` untuk menyimpan token ke AsyncStorage setelah login berhasil. Ini lebih clean daripada melakukannya di komponen karena logic penyimpanan token terkait erat dengan endpoint login.

#### 3.2 Task Service (`src/store/useCase/task/taskService.js`)

```javascript
import {Api} from '../../service';

export const TaskService = Api.injectEndpoints({
  endpoints: builder => ({
    getMyTasks: builder.query({
      query: () => '/v1/my-task/technician',
      providesTags: ['Tasks'],
    }),
    startTask: builder.mutation({
      query: ({id, ...data}) => ({
        url: `/v1/task/${id}`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Tasks'],
    }),
    checkinTask: builder.mutation({
      query: ({id, ...data}) => ({
        url: `/v1/task/${id}`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Tasks'],
    }),
    reportTask: builder.mutation({
      query: ({id, formData}) => ({
        url: `/v1/task/${id}`,
        method: 'POST',
        body: formData,
        // fetchBaseQuery otomatis handle FormData tanpa perlu set Content-Type
      }),
      invalidatesTags: ['Tasks'],
    }),
    checkoutTask: builder.mutation({
      query: ({id, formData}) => ({
        url: `/v1/task/${id}`,
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['Tasks'],
    }),
  }),
});

export const {
  useGetMyTasksQuery,
  useStartTaskMutation,
  useCheckinTaskMutation,
  useReportTaskMutation,
  useCheckoutTaskMutation,
} = TaskService;
```

**Keputusan Desain**: Untuk endpoint yang mengirim `multipart/form-data`, cukup pass `FormData` object sebagai `body`. `fetchBaseQuery` akan otomatis mendeteksi `FormData` dan TIDAK meng-set `Content-Type` header sehingga browser/RN menambahkan boundary yang benar.

#### 3.3 Attendance Service (`src/store/useCase/attendance/attendanceService.js`)

```javascript
import {Api} from '../../service';

export const AttendanceService = Api.injectEndpoints({
  endpoints: builder => ({
    checkinAttendance: builder.mutation({
      query: (payload) => ({
        url: '/v1/attendance/in',
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['Attendance'],
    }),
    checkoutAttendance: builder.mutation({
      query: (payload) => ({
        url: '/v1/attendance/out',
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['Attendance'],
    }),
    getAttendanceHistory: builder.query({
      query: () => '/v1/attendance/history',
      providesTags: ['Attendance'],
    }),
  }),
});

export const {
  useCheckinAttendanceMutation,
  useCheckoutAttendanceMutation,
  useGetAttendanceHistoryQuery,
} = AttendanceService;
```

#### 3.4 Profile Service (`src/store/useCase/profile/profileService.js`)

```javascript
import {Api} from '../../service';

export const ProfileService = Api.injectEndpoints({
  endpoints: builder => ({
    getProfile: builder.query({
      query: () => '/v1/user/',
      providesTags: ['Profile'],
    }),
    updateProfile: builder.mutation({
      query: (formData) => ({
        url: '/v1/user',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['Profile'],
    }),
  }),
});

export const {
  useGetProfileQuery,
  useUpdateProfileMutation,
} = ProfileService;
```

#### 3.5 Performance Service (`src/store/useCase/performance/performanceService.js`)

```javascript
import {Api} from '../../service';

export const PerformanceService = Api.injectEndpoints({
  endpoints: builder => ({
    getPerformance: builder.query({
      query: () => '/v1/peformance',
      providesTags: ['Performance'],
    }),
  }),
});

export const {useGetPerformanceQuery} = PerformanceService;
```

#### 3.6 Mesin Service (`src/store/useCase/mesin/mesinService.js`)

```javascript
import {Api} from '../../service';

export const MesinService = Api.injectEndpoints({
  endpoints: builder => ({
    getListMesin: builder.query({
      query: (machineId) => `/v1/machine/by?machineId=${machineId}`,
      providesTags: ['Mesin'],
    }),
    postListMesin: builder.mutation({
      query: ({id, formData}) => ({
        url: `/v1/machine/${id}`,
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['Mesin'],
    }),
    getMesinCategory: builder.query({
      query: () => '/v1/machine-category',
    }),
    getServiceRecord: builder.query({
      query: (id) => `/v1/machine/by?id=${id}`,
      providesTags: ['Mesin'],
    }),
    postPerbaikan: builder.mutation({
      query: (formData) => ({
        url: '/v1/task',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['Mesin', 'Tasks'],
    }),
    getMyTasksCustomer: builder.query({
      query: () => '/v1/my-task/customer',
      providesTags: ['Tasks'],
    }),
    getDetailPerbaikan: builder.query({
      query: (id) => `/v1/task/${id}`,
      providesTags: ['Tasks'],
    }),
  }),
});

export const {
  useGetListMesinQuery,
  usePostListMesinMutation,
  useGetMesinCategoryQuery,
  useGetServiceRecordQuery,
  usePostPerbaikanMutation,
  useGetMyTasksCustomerQuery,
  useGetDetailPerbaikanQuery,
} = MesinService;
```

#### 3.7 Support Service (`src/store/useCase/support/supportService.js`)

```javascript
import {Api} from '../../service';

export const SupportService = Api.injectEndpoints({
  endpoints: builder => ({
    getArea: builder.query({
      query: () => '/v1/area',
    }),
    getCustomerCategory: builder.query({
      query: () => '/v1/customer-category',
    }),
    getPaymentMethod: builder.query({
      query: () => '/v1/task/payment-method',
    }),
    sendTransfer: builder.mutation({
      query: ({id, ...data}) => ({
        url: `/v1/task/${id}`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Tasks'],
    }),
    rateTeknisi: builder.mutation({
      query: ({id, ...data}) => ({
        url: `/v1/task/${id}`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Tasks'],
    }),
  }),
});

export const {
  useGetAreaQuery,
  useGetCustomerCategoryQuery,
  useGetPaymentMethodQuery,
  useSendTransferMutation,
  useRateTeknisiMutation,
} = SupportService;
```

### 4. Store Configuration (`src/store/store.js`)

Update `store.js` untuk menghapus legacy reducers yang sudah dimigrasi dan memastikan hanya satu Api reducer + middleware yang terdaftar:

```javascript
import {configureStore} from '@reduxjs/toolkit';
import {Api} from './service';
import {authReducer} from './useCase/auth/auth';

const store = configureStore({
  reducer: {
    [Api.reducerPath]: Api.reducer,
    dataAuth: authReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false, // Nonaktifkan untuk AsyncStorage async operations
    }).concat(Api.middleware),
});

export default store;
```

**Keputusan Desain**:
- `serializableCheck: false` diperlukan karena `onQueryStarted` melakukan operasi async ke AsyncStorage
- Hanya satu `Api.reducer` dan `Api.middleware` yang diperlukan, karena semua service file menggunakan `injectEndpoints` pada Api yang sama
- Legacy reducers dihapus bertahap seiring migrasi komponen

### 5. Pattern Migrasi Komponen UI (Before/After)

#### Before (Legacy Pattern):

```javascript
import React, {useState, useEffect} from 'react';
import {Alert} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {APP_ENV} from '@env';
import LoadingComp from '../../component/LoadingComp';

const ProfileScreen = ({navigation}) => {
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      const token = await AsyncStorage.getItem('user_token');
      axios
        .get(`${APP_ENV}/v1/user/`, {
          headers: {
            Authorization: 'Bearer ' + token,
            Accept: 'application/json',
          },
        })
        .then(res => {
          setProfile(res.data.data);
          setLoading(false);
        })
        .catch(err => {
          Alert.alert('Peringatan', err.response.data.message);
          setLoading(false);
        });
    };
    fetchProfile();
  }, []);

  return (
    <>
      <LoadingComp loading={loading} />
      {/* render profile... */}
    </>
  );
};
```

#### After (RTK Query Pattern):

```javascript
import React from 'react';
import {Alert} from 'react-native';
import {useGetProfileQuery} from '../../store/useCase/profile/profileService';
import LoadingComp from '../../component/LoadingComp';

const ProfileScreen = ({navigation}) => {
  const {data, isLoading, error} = useGetProfileQuery();

  if (error) {
    Alert.alert('Peringatan', error.data?.message);
  }

  return (
    <>
      <LoadingComp loading={isLoading} />
      {/* render profile menggunakan data?.data */}
    </>
  );
};
```

#### Before (Mutation Legacy Pattern):

```javascript
const handleSubmit = async () => {
  setLoading(true);
  const token = await AsyncStorage.getItem('user_token');
  const formData = new FormData();
  formData.append('image', photo);
  formData.append('name', name);

  axios
    .post(`${APP_ENV}/v1/user`, formData, {
      headers: {
        Authorization: 'Bearer ' + token,
        Accept: 'application/json',
        'Content-Type': 'multipart/form-data',
      },
    })
    .then(res => {
      setLoading(false);
      navigation.goBack();
    })
    .catch(err => {
      setLoading(false);
      Alert.alert('Peringatan', err.response.data.message);
    });
};
```

#### After (RTK Query Mutation Pattern):

```javascript
import {useUpdateProfileMutation} from '../../store/useCase/profile/profileService';

const EditProfileScreen = ({navigation}) => {
  const [updateProfile, {isLoading}] = useUpdateProfileMutation();

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append('image', photo);
    formData.append('name', name);

    try {
      await updateProfile(formData).unwrap();
      navigation.goBack();
    } catch (err) {
      Alert.alert('Peringatan', err.data?.message);
    }
  };

  return (
    <>
      <LoadingComp loading={isLoading} />
      {/* form UI... */}
    </>
  );
};
```

### 6. Navigasi Auth Check (`src/navigation/index.js`)

Migrasi auth check menggunakan `useLazyCheckAuthQuery` agar bisa di-trigger secara manual:

```javascript
import React, {useState, useEffect} from 'react';
import {Alert} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useLazyCheckAuthQuery} from '../store/useCase/auth/authService';
import MainStackNavigation from './MainStackNavigation';

const AppNavigation = () => {
  const [initialRoute, setInitialRoute] = useState('Login');
  const [isReady, setIsReady] = useState(false);
  const [triggerCheckAuth] = useLazyCheckAuthQuery();

  useEffect(() => {
    const bootstrap = async () => {
      const token = await AsyncStorage.getItem('user_token');
      const role = await AsyncStorage.getItem('role');

      if (!token || !role) {
        setInitialRoute('Login');
        setIsReady(true);
        return;
      }

      try {
        await triggerCheckAuth().unwrap();
        if (role === 'customer') {
          setInitialRoute('Client');
        } else if (role === 'teknisi') {
          setInitialRoute('MainHome');
        }
      } catch (err) {
        await AsyncStorage.removeItem('user_token');
        await AsyncStorage.removeItem('role');
        setInitialRoute('Login');
      }

      setIsReady(true);
    };

    bootstrap();
  }, []);

  if (!isReady) return null; // atau <Splashscreen />

  return (
    <NavigationContainer>
      <MainStackNavigation initialRoute={initialRoute} />
    </NavigationContainer>
  );
};

export default AppNavigation;
```

## Data Models

### API Response Structure

Berdasarkan analisis kode legacy, semua endpoint menggunakan response structure yang konsisten:

```typescript
// Response sukses
interface ApiResponse<T> {
  data: T;
  message?: string;
}

// Response error
interface ApiError {
  data: {
    message: string;
  };
  status: number;
}
```

### Tag Types untuk Cache Invalidation

| Tag | Provided By | Invalidated By |
|-----|-------------|----------------|
| `Profile` | `getProfile` | `updateProfile` |
| `Tasks` | `getMyTasks`, `getMyTasksCustomer`, `getDetailPerbaikan` | `startTask`, `checkinTask`, `reportTask`, `checkoutTask`, `postPerbaikan`, `sendTransfer`, `rateTeknisi` |
| `Attendance` | `getAttendanceHistory` | `checkinAttendance`, `checkoutAttendance` |
| `Mesin` | `getListMesin`, `getServiceRecord` | `postListMesin`, `postPerbaikan` |
| `Performance` | `getPerformance` | (tidak ada mutasi langsung — di-fetch ulang manual jika perlu) |

### Struktur File Target

```
src/store/
├── service/
│   └── index.js              # createApi + baseQueryWith401Handler + tagTypes
├── useCase/
│   ├── auth/
│   │   ├── auth.js           # authSlice (extraReducers)
│   │   └── authService.js    # injectEndpoints: login, register, OTP, checkAuth
│   ├── task/
│   │   └── taskService.js    # injectEndpoints: getMyTasks, start, checkin, report, checkout
│   ├── attendance/
│   │   └── attendanceService.js  # injectEndpoints: checkin, checkout, history
│   ├── profile/
│   │   └── profileService.js # injectEndpoints: getProfile, updateProfile
│   ├── performance/
│   │   └── performanceService.js # injectEndpoints: getPerformance
│   ├── mesin/
│   │   └── mesinService.js   # injectEndpoints: listMesin, category, serviceRecord, perbaikan
│   └── support/
│       └── supportService.js # injectEndpoints: area, category, payment, transfer, rate
└── store.js                  # configureStore (hanya Api.reducer + authReducer)
```

## Error Handling

### Strategi Error Handling

1. **Global 401 Handling**: Custom base query mendeteksi status 401 dan menghapus token/role dari AsyncStorage. Komponen UI bertanggung jawab mengarahkan user ke Login.

2. **Per-endpoint Error di Komponen**: Setiap komponen yang menggunakan hooks harus menangani error:

```javascript
// Untuk Query
const {data, error, isLoading} = useGetProfileQuery();

useEffect(() => {
  if (error) {
    Alert.alert('Peringatan', error.data?.message || 'Terjadi kesalahan');
  }
}, [error]);

// Untuk Mutation
const handleAction = async () => {
  try {
    await someMutation(payload).unwrap();
    // sukses
  } catch (err) {
    Alert.alert('Peringatan', err.data?.message || 'Terjadi kesalahan');
  }
};
```

3. **Network Error**: RTK Query otomatis menangani network error dan menyediakan `error.status === 'FETCH_ERROR'` untuk kasus offline.

4. **Retry Logic**: Tidak diperlukan custom retry — RTK Query menyediakan opsi `retry` jika diperlukan di masa depan.

### Error Type Mapping

| HTTP Status | Handling |
|-------------|----------|
| 401 | Hapus token + role dari AsyncStorage, return error ke UI |
| 400/422 | Tampilkan `error.data.message` via Alert |
| 500 | Tampilkan pesan generic "Terjadi kesalahan server" |
| Network Error | RTK Query set `error.status = 'FETCH_ERROR'` |

## Testing Strategy

### Pendekatan Testing

Migrasi ini bersifat **infrastruktur dan konfigurasi** — mengganti pattern pemanggilan API tanpa mengubah business logic. Property-based testing TIDAK sesuai untuk kasus ini karena:
- Mayoritas kode bersifat deklaratif (endpoint definitions)
- Testing melibatkan verifikasi wiring yang benar (integration)
- Tidak ada transformasi data kompleks atau parser

### Unit Tests

| Target | Test |
|--------|------|
| `baseQueryWith401Handler` | Mock response 401 → verifikasi AsyncStorage.removeItem dipanggil |
| `prepareHeaders` | Mock AsyncStorage.getItem → verifikasi header Authorization ter-set |
| `onQueryStarted` (login) | Mock queryFulfilled → verifikasi token tersimpan di AsyncStorage |

### Integration Tests

| Target | Test |
|--------|------|
| Auth flow | Login → token tersimpan → request berikutnya menyertakan token |
| Cache invalidation | `updateProfile` → `getProfile` di-refetch otomatis |
| Error handling | API return error → Alert tampil dengan pesan yang benar |
| 401 flow | Request return 401 → token terhapus dari AsyncStorage |

### Manual Testing Checklist

- [ ] Login teknisi → navigasi ke MainHome
- [ ] Login customer → navigasi ke Client
- [ ] Token expired → redirect ke Login
- [ ] Upload foto profile → data ter-update
- [ ] Start task → list task ter-refresh
- [ ] Report task dengan foto → upload berhasil
- [ ] Offline → error message tampil
