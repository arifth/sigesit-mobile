import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {APP_ENV} from '@env';

export const Api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: APP_ENV,
  }),
  endpoints: build => ({
    getTodos: build.query({
      query: () => '/todos',
    }),
  }),
});

export const {useGetTodosQuery} = Api;
