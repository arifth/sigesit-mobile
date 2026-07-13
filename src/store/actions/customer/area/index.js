import axios from 'axios';
import {ENV} from '../../../../config/env';
import {GET_AREA, GET_AREA_ERROR} from './types';

export const areaAction = () => {
  return dispatch => {
    axios
      .get(`${ENV.APP_ENV}/v1/area`, {
        // headers: {
        //   Authorization: 'Bearer ' + token,
        //   Accept: 'application/json',
        // },
      })
      .then(res => {
        console.log(res);
        dispatch({
          type: GET_AREA,
          payload: res.data.data,
        });
      })
      .catch(err => {
        console.log(err);
        dispatch({
          type: GET_AREA_ERROR,
          payload: err.response.data.message,
        });
      });
  };
};
