import axios from 'axios';
import {ENV} from '../../../../config/env';
import {GET_CATEGORY, GET_CATEGORY_ERROR} from './types';

export const categoryAction = () => {
  return dispatch => {
    axios
      .get(`${ENV.APP_ENV}/v1/customer-category`, {
        // headers: {
        //   Authorization: 'Bearer ' + token,
        //   Accept: 'application/json',
        // },
      })
      .then(res => {
        dispatch({
          type: GET_CATEGORY,
          payload: res.data.data,
        });
      })
      .catch(err => {
        console.log(err);
        dispatch({
          type: GET_CATEGORY_ERROR,
          payload: err.response.data.message,
        });
      });
  };
};
