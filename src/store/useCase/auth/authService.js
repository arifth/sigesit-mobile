import {Api} from '../../service';

export const AuthSliceService = Api.injectEndpoints({
  endpoints: builder => ({
    loginAsUser: builder.query({
      query: payload => ({
        url: '/products',
      }),
    }),
  }),
});

export const {useLoginAsUserQuery} = AuthSliceService;
