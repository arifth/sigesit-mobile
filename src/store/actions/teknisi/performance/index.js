import {GET_PROFILE_ERROR} from '../../customer/profile/types';
import {GET_PERFORMANCE, GET_PERFORMANCE_ERROR} from './types';
import axios from 'axios';
import {ENV} from '../../../../config/env';
import {Alert} from 'react-native';

export const getPerformance = token => {
  return dispatch => {
    axios
      .get(`${ENV.APP_ENV}/v1/peformance`, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
        },
      })
      .then(res => {
        console.log(res.data.data);
        dispatch({
          type: GET_PERFORMANCE,
          payload: res.data.data,
          loading: false,
        });
      })
      .catch(err => {
        console.log(err,'error');
        Alert.alert('Peringatan', err.response.data.message);
        dispatch({
          type: GET_PERFORMANCE_ERROR,
          payload: err.response.data.message,
          loading: false,
        });
      });
  };
};
