import {
  LOGOUT_TEKNISI,
  POST_LOGIN_TEKNISI,
  POST_LOGIN_TEKNISI_ERROR,
} from '../../../actions/teknisi/auth/types';

const initialState = {
  login: '',
  register: '',
  verifikasi: '',
  loading: false,
};

export default function (state = initialState, action) {
  switch (action.type) {
    case POST_LOGIN_TEKNISI:
      return {
        ...state,
        login: action.payload,
        loading: true,
      };
    case POST_LOGIN_TEKNISI_ERROR:
      return {
        ...state,
        login: action.payload,
        loading: false,
      };
    case LOGOUT_TEKNISI:
      return {
        ...state,
        login: action.payload,
        loading: action.loading,
      };

    default:
      return state;
  }
}
