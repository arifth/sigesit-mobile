import {
  LOGOUT,
  POST_LOGIN,
  POST_LOGIN_ERROR,
  POST_REGISTER,
  POST_REGISTER_ERROR,
  VERIFIKASI_OTP,
  VERIFIKASI_OTP_ERROR,
} from '../../../actions/customer/auth/types';

const initialState = {
  login: '',
  register: '',
  verifikasi: '',
  loading: false,
};

export default function (state = initialState, action) {
  switch (action.type) {
    case POST_LOGIN:
      return {
        ...state,
        login: action.payload,
        loading: true,
      };
    case POST_LOGIN_ERROR:
      return {
        ...state,
        login: action.payload,
        loading: false,
      };
    case POST_REGISTER:
      return {
        ...state,
        register: action.payload,
        loading: false,
      };
    case POST_REGISTER_ERROR:
      return {
        ...state,
        register: action.payload,
        loading: false,
      };

    case VERIFIKASI_OTP:
      return {
        ...state,
        verifikasi: action.payload,
        loading: false,
      };
    case VERIFIKASI_OTP_ERROR:
      return {
        ...state,
        verifikasi: action.payload,
        loading: false,
      };
    case LOGOUT:
      return {
        ...state,
        login: action.payload,
        loading: action.loading,
      };

    default:
      return state;
  }
}
