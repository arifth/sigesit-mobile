import axios from 'axios';
import {ENV} from '../../../../config/env';
import {
  GET_PROFILE,
  GET_PROFILE_ERROR,
  UPDATE_PROFILE,
  UPDATE_PROFILE_ERROR,
} from './types';
import {Alert} from 'react-native';

export const profileAction = token => {
  return dispatch => {
    axios
      .get(`${ENV.APP_ENV}/v1/user/`, {
        headers: {
          Authorization: 'Bearer ' + token,
          Accept: 'application/json',
        },
      })
      .then(res => {
        console.log(res);
        dispatch({
          type: GET_PROFILE,
          payload: res.data.data,
        });
      })
      .catch(err => {
        Alert.alert('Peringatan', err.response.data.message);
        dispatch({
          type: GET_PROFILE_ERROR,
          payload: err.response.data.message,
        });
      });
  };
};

export const updateProfileAction = (data, token, navigation) => {
  return dispatch => {
    dispatch({
      type: UPDATE_PROFILE,
      payload: '',
      loading: true,
    });
    axios
      .post(`${ENV.APP_ENV}/v1/user`, data, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
          'Content-Type': 'multipart/form-data',
        },
      })
      .then(res => {
        dispatch({
          type: UPDATE_PROFILE,
          payload: res.data.data,
          loading: false,
        });
        navigation.goBack();
      })
      .catch(err => {
        console.log(err,'error');
        Alert.alert('Peringatan', err.response.data.message);
        dispatch({
          type: UPDATE_PROFILE_ERROR,
          payload: err.response.data.message,
          loading: false,
        });
      });
  };
};
