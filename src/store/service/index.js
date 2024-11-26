import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';

export const Api = createApi({
  baseQuery: fetchBaseQuery({
    // Fill in your own server starting URL here
    baseUrl: 'https://dummyjson.com',
  }),
  endpoints: build => ({
    getTodos: build.query({
      query: () => '/todos',
    }),
  }),
});

export const {useGetTodosQuery} = Api;
