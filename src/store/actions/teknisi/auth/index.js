import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {ENV} from '../../../../config/env';
import {Alert} from 'react-native';
import {
  LOGOUT_TEKNISI,
  POST_LOGIN_TEKNISI,
  POST_LOGIN_TEKNISI_ERROR,
} from './types';

export const loginTeknisiAction = (data, navigation) => {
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

  return dispatch => {
    dispatch({
      type: POST_LOGIN_TEKNISI,
      payload: '',
      loading: false,
    });
    axios
      .post(`${ENV.APP_ENV}/v1/login-id`, data)
      .then(res => {
        dispatch({
          type: POST_LOGIN_TEKNISI,
          payload: res.data.data,
          loading: true,
        });
        saveDataLogin(res.data.data.token, res.data.data.role);
        navigation.reset({
          index: 0,
          routes: [{name: 'MainHome'}],
        });
      })
      .catch(err => {
        console.log(err);
        dispatch({
          type: POST_LOGIN_TEKNISI_ERROR,
          payload: err.response.data,
          loading: false,
        });
        Alert.alert('Peringatan', err.response.data);
      });
  };
};

// logout action
export const logoutTeknisiAction = navigation => {
  return async dispatch => {
    dispatch({
      type: LOGOUT_TEKNISI,
      payload: '',
      loading: true,
    });
    try {
      dispatch({
        type: LOGOUT_TEKNISI,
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
        type: LOGOUT_TEKNISI,
        payload: '',
        loading: false,
      });
    }
  };
};
