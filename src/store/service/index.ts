import {
  createApi,
  fetchBaseQuery,
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import {ENV} from '../../config/env';
import AsyncStorage from '@react-native-async-storage/async-storage';

const baseQuery = fetchBaseQuery({
  baseUrl: ENV.APP_ENV,
  prepareHeaders: async headers => {
    const token = await AsyncStorage.getItem('user_token');
    headers.set('Accept', 'application/json');
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWith401Handler: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    await AsyncStorage.removeItem('user_token');
    await AsyncStorage.removeItem('role');
  }

  return result;
};

export type TagTypes = 'Profile' | 'Tasks' | 'Attendance' | 'Mesin' | 'Performance';

export const Api = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWith401Handler,
  tagTypes: ['Profile', 'Tasks', 'Attendance', 'Mesin', 'Performance'] as const,
  endpoints: () => ({}),
});
