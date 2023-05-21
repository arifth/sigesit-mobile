import {GET_PAYMENT_METHOD} from '../../../actions/customer/payment/types';

const initialState = {
  payment: '',
  id: '',
  loading: true,
  updateData: {},
};

export default function (state = initialState, action) {
  switch (action.type) {
    case GET_PAYMENT_METHOD:
      return {
        ...state,
        payment: action.payload,
        loading: false,
      };
    default:
      return state;
  }
}
