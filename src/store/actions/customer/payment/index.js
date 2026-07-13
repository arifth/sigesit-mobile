import axios from 'axios';
import {ENV} from '../../../../config/env';
import {GET_PAYMENT_METHOD, GET_PAYMENT_METHOD_ERROR} from './types';

export const paymentAction = token => {
  return dispatch => {
    axios
      .get(`${ENV.APP_ENV}/v1/task/payment-method`, {
        headers: {
          Authorization: 'Bearer ' + token,
          Accept: 'application/json',
        },
      })
      .then(res => {
        console.log(res);
        dispatch({
          type: GET_PAYMENT_METHOD,
          payload: res.data.data,
        });
      })
      .catch(err => {
        dispatch({
          type: GET_PAYMENT_METHOD_ERROR,
          payload: err.response.data.message,
        });
      });
  };
};
