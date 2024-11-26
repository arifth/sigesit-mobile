import {Api} from '../../service';

export const AuthSliceService = Api.injectEndpoints({
  endpoints: builder => ({
    loginAsUser: builder.mutation({
      query: payload => ({
        url: '/api/v1/login',
        method: 'POST',
        body: payload,
      }),
    }),
  }),
});

export const {useLoginAsUserMutation} = AuthSliceService;
