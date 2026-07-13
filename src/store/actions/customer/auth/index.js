import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {
  LOGOUT,
  POST_LOGIN,
  POST_LOGIN_ERROR,
  POST_REGISTER,
  POST_REGISTER_ERROR,
  RESEND_OTP,
  RESEND_OTP_ERROR,
  VERIFIKASI_OTP,
  VERIFIKASI_OTP_ERROR,
} from './types';
import {ENV} from '../../../../config/env';
import {Alert} from 'react-native';

// save data login
const saveDataLogin = async (token, role) => {
  try {
    if (token !== null) {
      await AsyncStorage.setItem('user_token', token);
      await AsyncStorage.setItem('role', role);
    }
  } catch (error) {
    console.log(error);
  }
};

export const loginAction = (data, navigation) => {
  return dispatch => {
    dispatch({
      type: POST_LOGIN,
      payload: '',
      loading: false,
    });
    axios
      .post(`${ENV.APP_ENV}/v1/login`, data)
      .then(res => {
        dispatch({
          type: POST_LOGIN,
          payload: res.data.data,
          loading: true,
        });
        saveDataLogin(res.data.data.token, res.data.data.role);
        if (res.data.data.role == 'customer') {
          navigation.reset({
            index: 0,
            routes: [{name: 'Client'}],
          });
        } else {
          navigation.reset({
            index: 0,
            routes: [{name: 'MainHome'}],
          });
        }
      })
      .catch(err => {
        dispatch({
          type: POST_LOGIN_ERROR,
          payload: err.response.data,
          loading: false,
        });
        Alert.alert('Peringatan', err.response.data.message);
      });
  };
};

export const registerAction = (data, navigation) => {
  return dispatch => {
    dispatch({
      type: POST_REGISTER,
      payload: '',
      loading: true,
    });
    axios
      .post(`${ENV.APP_ENV}/v1/register`, data)
      .then(res => {
        dispatch({
          type: POST_REGISTER,
          payload: res.data.data,
          loading: false,
        });
        navigation.navigate('VerifikasiOTP', res.data.data);
      })
      .catch(err => {
        dispatch({
          type: POST_REGISTER_ERROR,
          payload: err.response.data.message,
          loading: false,
        });
        Alert.alert('Peringatan', err.response.data.message);
      });
  };
};

export const verifikasiOTPAction = (data, navigation) => {
  return dispatch => {
    dispatch({
      type: VERIFIKASI_OTP,
      payload: '',
      loading: true,
    });
    axios
      .post(`${ENV.APP_ENV}/v1/verify-email`, data)
      .then(res => {
        dispatch({
          type: VERIFIKASI_OTP,
          payload: res.data.data,
          loading: false,
        });
        navigation.navigate('Login');
      })
      .catch(err => {
        dispatch({
          type: VERIFIKASI_OTP_ERROR,
          payload: err.response.data.message,
          loading: false,
        });
        Alert.alert('Peringatan', err.response.data.message);
      });
  };
};

export const verifikasiResendOTPAction = (data, navigation) => {
  return dispatch => {
    dispatch({
      type: RESEND_OTP,
      payload: '',
      loading: true,
    });
    axios
      .post(`${ENV.APP_ENV}/v1/resend-otp`, data)
      .then(res => {
        dispatch({
          type: RESEND_OTP,
          payload: res.data.data,
          loading: false,
        });
      })
      .catch(err => {
        dispatch({
          type: RESEND_OTP_ERROR,
          payload: err.response.data.message,
          loading: false,
        });
        Alert.alert('Peringatan', err.response.data.message);
      });
  };
};

// logout action
export const logoutAction = navigation => {
  return async dispatch => {
    dispatch({
      type: LOGOUT,
      payload: '',
      loading: true,
    });
    try {
      dispatch({
        type: LOGOUT,
        payload: '',
        loading: false,
      });
      await AsyncStorage.removeItem('user_token');
      await AsyncStorage.removeItem('role');
      navigation.reset({
        index: 0,
        routes: [{name: 'Login'}],
      });
    } catch (error) {
      dispatch({
        type: LOGOUT,
        payload: '',
        loading: false,
      });
    }
  };
};