import {
  CHECKIN_TASK_CUST,
  CHECKIN_TASK_CUST_ERROR,
  CHECKOUT_TASK,
  CHECKOUT_TASK_ERROR,
  GET_TASK,
  GET_TASK_ERROR,
  REPORT_TASK_CUST,
  REPORT_TASK_CUST_ERROR,
  START_TASK,
  START_TASK_ERROR,
} from './types';
import axios from 'axios';
import {ENV} from '../../../../config/env';
import {Alert} from 'react-native';

export const taskAction = token => {
  return dispatch => {
    axios
      .get(`${ENV.APP_ENV}/v1/my-task/technician`, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
        },
      })
      .then(res => {
        console.log(res, 'res data');
        dispatch({
          type: GET_TASK,
          payload: res.data.data,
          loading: false,
        });
      })
      .catch(err => {
        Alert.alert('Peringatan', err.response.data.message);
        dispatch({
          type: GET_TASK_ERROR,
          payload: err.response.data.message,
          loading: false,
        });
      });
  };
};

export const startTaskAction = (token, id, data, navigation) => {
  return dispatch => {
    dispatch({
      type: START_TASK,
      payload: '',
      loading: false,
    });
    axios
      .post(`${ENV.APP_ENV}/v1/task/${id}`, data, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
        },
      })
      .then(res => {
        dispatch({
          type: START_TASK,
          payload: res.data.data,
          loading: true,
        });
        navigation.navigate('MapsAbsen', res.data.data);
      })
      .catch(err => {
        Alert.alert('Peringatan', err.response.data.message);
        dispatch({
          type: START_TASK_ERROR,
          payload: err.response.data.message,
          loading: false,
        });
      });
  };
};

export const checkinTaskAction = (token, id, data, navigation) => {
  return dispatch => {
    dispatch({
      type: CHECKIN_TASK_CUST,
      payload: '',
      loading: false,
    });
    axios
      .post(`${ENV.APP_ENV}/v1/task/${id}`, data, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
        },
      })
      .then(res => {
        dispatch({
          type: CHECKIN_TASK_CUST,
          payload: res.data.data,
          loading: true,
        });
        navigation.navigate('SendAbsen', res.data.data);
      })
      .catch(err => {
        Alert.alert('Peringatan', err.response.data.message);
        dispatch({
          type: CHECKIN_TASK_CUST_ERROR,
          payload: err.response.data.message,
          loading: false,
        });
      });
  };
};

export const reportTaskAction = (token, id, data, navigation) => {
  return dispatch => {
    dispatch({
      type: REPORT_TASK_CUST,
      payload: '',
      loading: false,
    });
    axios
      .post(`${ENV.APP_ENV}/v1/task/${id}`, data, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
          'Content-Type': 'multipart/form-data',
        },
      })
      .then(res => {
        dispatch({
          type: REPORT_TASK_CUST,
          payload: res.data.data,
          loading: true,
        });
        navigation.navigate('AbsenCheckout', res.data.data);
      })
      .catch(err => {
        Alert.alert('Peringatan', err.response.data.message);
        dispatch({
          type: REPORT_TASK_CUST_ERROR,
          payload: err.response.data.message,
          loading: false,
        });
      });
  };
};

export const checkoutTaskAction = (token, id, data, navigation) => {
  return dispatch => {
    dispatch({
      type: CHECKOUT_TASK,
      payload: '',
      loading: false,
    });
    axios
      .post(`${ENV.APP_ENV}/v1/task/${id}`, data, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
          'Content-Type': 'multipart/form-data',
        },
      })
      .then(res => {
        dispatch({
          type: CHECKOUT_TASK,
          payload: res.data.data,
          loading: true,
        });
        navigation.navigate('MainHome');
      })
      .catch(err => {
        console.log(err);
        Alert.alert('Peringatan', err.response.data.message);
        dispatch({
          type: CHECKOUT_TASK_ERROR,
          payload: err.response.data.message,
          loading: false,
        });
      });
  };
};
