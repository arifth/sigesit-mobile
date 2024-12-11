import {createSlice} from '@reduxjs/toolkit';
import {AuthSliceService} from './authService';
import AsyncStorage from '@react-native-async-storage/async-storage';

type loginCredsState = {
  id: null | string;
  userId: string;
  fullName: string;
  email: string;
  isEmailVerified: boolean;
  role: string;
  image: null;
  token: string;
  isLoggedIn: boolean;
};
const loginCreds: loginCredsState = {
  id: null,
  userId: '',
  fullName: '',
  email: '',
  isEmailVerified: false,
  role: '',
  image: null,
  token: '',
  isLoggedIn: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState: {loginCreds},
  reducers: {
    login: state => {
      state.loginCreds.isLoggedIn = true;
    },
    logout: state => {
      state.loginCreds.isLoggedIn = false;
    },
    //   setCredentials: (state, action) => {
    //     state.isLoading = false;
    //     state.fullName = action?.payload?.userName;
    //     state.token = action?.payload?.token;
    //     state.refreshToken = action?.payload?.refreshToken;
    //   },
    //   logOut: state => {
    //     state.token = null;
    //     state.fullName = null;
    //     const tld = getTld(window.location.hostname);
    //     deleteCookie(TOKEN_STORAGE, '/', `.${tld}`);
    //     deleteCookie(EXPIRE_TOKEN_TIME, '/', `.${tld}`);
    //     deleteCookie(REFRESH_TOKEN, '/', `.${tld}`);
    //   },
    //   setResentOtpToken: (state, action) => {
    //     state.resendOTPToken = action.payload?.resendOTPToken;
    //     state.email = action.payload?.email;
    //   },
    //   removeMessage: state => {
    //     state.messageError = '';
    //   },
  },
  extraReducers(builder) {
    builder.addMatcher(
      AuthSliceService.endpoints.loginAsUser.matchFulfilled,
      (state, action) => {
        AsyncStorage.setItem('loginCreds', JSON.stringify(action.payload.data));
        state.loginCreds = {...action.payload.data, isLoggedIn: true};
      },
    );
  },
});

export const {login, logout} = authSlice.actions;
export const authReducer = authSlice.reducer;
