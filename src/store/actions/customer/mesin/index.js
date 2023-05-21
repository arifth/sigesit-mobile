import axios from 'axios';
import {APP_ENV} from '@env';
import {
  DETAIL_SERVICE,
  DETAIL_SERVICE_ERROR,
  GET_LIST_MESIN,
  GET_LIST_MESIN_ERROR,
  GET_MESIN_CATEGORY,
  GET_MESIN_CATEGORY_ERROR,
  GET_SERVICE,
  GET_SERVICE_ERROR,
  GET_SERVICE_RECORD_MESIN,
  GET_SERVICE_RECORD_MESIN_ERROR,
  POST_LIST_MESIN,
  POST_LIST_MESIN_ERROR,
  POST_PERBAIKAN_MESIN,
  POST_PERBAIKAN_MESIN_ERROR,
  RATE_TEKNISI,
  RATE_TEKNISI_ERROR,
  TRANSFER_PAYMENT,
  TRANSFER_PAYMENT_ERROR,
} from './types';
import {Alert} from 'react-native';

export const postListMesinAction = (data, id, token, navigation) => {
  console.log(`${APP_ENV}/v1/machine/${id}`, 'hehehe');
  return dispatch => {
    dispatch({
      type: POST_LIST_MESIN,
      payload: '',
      loading: true,
    });
    axios
      .post(`${APP_ENV}/v1/machine/${id}`, data, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
          'Content-Type': 'multipart/form-data',
        },
      })
      .then(res => {
        console.log(res.data.data, 'berhasil');
        dispatch({
          type: POST_LIST_MESIN,
          payload: res.data.data,
          loading: false,
        });
        navigation.navigate('Client');
      })
      .catch(err => {
        console.log(err, 'error');
        Alert.alert('Peringatan', err.response.data.message);
        dispatch({
          type: POST_LIST_MESIN_ERROR,
          payload: err.response.data.message,
          loading: false,
        });
      });
  };
};

export const listMesinAction = (id, token) => {
  return dispatch => {
    axios
      .get(`${APP_ENV}/v1/machine/by?machineId=${id}`, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
        },
      })
      .then(res => {
        //console.log(res);
        dispatch({
          type: GET_LIST_MESIN,
          payload: res.data.data,
          loading: false,
        });
      })
      .catch(err => {
        Alert.alert('Peringatan', err.response.data.message);
        dispatch({
          type: GET_LIST_MESIN_ERROR,
          payload: err.response.data.message,
          loading: false,
        });
      });
  };
};

export const mesinCategoryAction = token => {
  return dispatch => {
    axios
      .get(`${APP_ENV}/v1/machine-category`, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
        },
      })
      .then(res => {
        dispatch({
          type: GET_MESIN_CATEGORY,
          payload: res.data.data,
          loading: false,
        });
      })
      .catch(err => {
        Alert.alert('Peringatan', err.response.data.message);
        dispatch({
          type: GET_MESIN_CATEGORY_ERROR,
          payload: err.response.data.message,
          loading: false,
        });
      });
  };
};

export const postPerbaikanMesin = (data, token, navigation) => {
  return dispatch => {
    dispatch({
      type: POST_PERBAIKAN_MESIN,
      payload: '',
      loading: false,
    });
    axios
      .post(`${APP_ENV}/v1/task`, data, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
          // 'Content-Type': 'multipart/form-data',
        },
      })
      .then(res => {
        navigation.navigate('Client');
        dispatch({
          type: POST_PERBAIKAN_MESIN,
          payload: res.data.data,
          loading: true,
        });
      })
      .catch(err => {
        Alert.alert('Peringatan', err.response.data.message);
        dispatch({
          type: POST_PERBAIKAN_MESIN_ERROR,
          payload: err.response.data.message,
          loading: false,
        });
      });
  };
};

export const serviceRecordMesinAction = (id, token) => {
  return dispatch => {
    axios
      .get(`${APP_ENV}/v1/machine/by?id=${id}`, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
        },
      })
      .then(res => {
        dispatch({
          type: GET_SERVICE_RECORD_MESIN,
          payload: res.data,
          loading: false,
        });
      })
      .catch(err => {
        Alert.alert('Peringatan', err.response.data.message);
        dispatch({
          type: GET_SERVICE_RECORD_MESIN_ERROR,
          payload: err.response.data.message,
          loading: false,
        });
      });
  };
};

export const perbaikanMesinAction = token => {
  return dispatch => {
    axios
      .get(`${APP_ENV}/v1/my-task/customer`, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
        },
      })
      .then(res => {
        dispatch({
          type: GET_SERVICE,
          payload: res.data.data,
          loading: false,
        });
      })
      .catch(err => {
        Alert.alert('Peringatan', err.response.data.message);
        dispatch({
          type: GET_SERVICE_ERROR,
          payload: err.response.data.message,
          loading: false,
        });
      });
  };
};

export const detailPerbaikanAction = (id, token) => {
  return dispatch => {
    axios
      .get(`${APP_ENV}/v1/task/${id}`, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
        },
      })
      .then(res => {
        dispatch({
          type: DETAIL_SERVICE,
          payload: res.data.data,
          loading: false,
        });
      })
      .catch(err => {
        Alert.alert('Peringatan', err.response.data.message);
        dispatch({
          type: DETAIL_SERVICE_ERROR,
          payload: err.response.data.message,
          loading: false,
        });
      });
  };
};

export const kirimTransferAction = (id, token, data, navigation) => {
  return dispatch => {
    dispatch({
      type: TRANSFER_PAYMENT,
      payload: '',
      loading: false,
    });

    axios
      .post(`${APP_ENV}/v1/task/${id}`, data, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
          // 'Content-Type': 'multipart/form-data',
        },
      })
      .then(res => {
        dispatch({
          type: TRANSFER_PAYMENT,
          payload: res.data.data,
          loading: true,
        });
        navigation.navigate('Client');
      })
      .catch(err => {
        Alert.alert('Peringatan', err.response.data.message);
        dispatch({
          type: TRANSFER_PAYMENT_ERROR,
          payload: err.response.data.message,
          loading: false,
        });
      });
  };
};

export const rateAction = (id, token, data, navigation) => {
  return dispatch => {
    dispatch({
      type: RATE_TEKNISI,
      payload: '',
      loading: false,
    });
    axios
      .post(`${APP_ENV}/v1/task/${id}`, data, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
          // 'Content-Type': 'multipart/form-data',
        },
      })
      .then(res => {
        //console.log(res);
        dispatch({
          type: RATE_TEKNISI,
          payload: res.data.data,
          loading: true,
        });
        navigation.navigate('Client');
      })
      .catch(err => {
        Alert.alert('Peringatan', err.response.data.message);
        dispatch({
          type: RATE_TEKNISI_ERROR,
          payload: err.response.data.message,
          loading: false,
        });
      });
  };
};
