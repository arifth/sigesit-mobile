import {
  DETAIL_SERVICE,
  GET_LIST_MESIN,
  GET_MESIN_CATEGORY,
  GET_SERVICE,
  GET_SERVICE_RECORD_MESIN,
  POST_LIST_MESIN,
  POST_PERBAIKAN_MESIN,
  RATE_TEKNISI,
  TRANSFER_PAYMENT,
} from '../../../actions/customer/mesin/types';

const initialState = {
  mesin: '',
  mesin_category: '',
  service_mesin: '',
  service_record_mesin: '',
  detail_service: '',
  id: '',
  loading: true,
  kirim_transfer: '',
  perbaikan_mesin: '',
  rate: '',
  updateData: {},
};

export default function (state = initialState, action) {
  switch (action.type) {
    case GET_LIST_MESIN:
      return {
        ...state,
        mesin: action.payload,
        loading: false,
      };
    case POST_LIST_MESIN:
      return {
        ...state,
        updateData: action.payload,
        loading: false,
      };
    case GET_MESIN_CATEGORY:
      return {
        ...state,
        mesin_category: action.payload,
        loading: false,
      };
    case GET_SERVICE_RECORD_MESIN:
      return {
        ...state,
        service_mesin: action.payload,
        loading: false,
      };
    case GET_SERVICE:
      return {
        ...state,
        service_record_mesin: action.payload,
        loading: false,
      };
    case DETAIL_SERVICE:
      return {
        ...state,
        detail_service: action.payload,
        loading: false,
      };
    case TRANSFER_PAYMENT:
      return {
        ...state,
        kirim_transfer: action.payload,
        loading: true,
      };
    case RATE_TEKNISI:
      return {
        ...state,
        rate: action.payload,
        loading: true,
      };
    case POST_PERBAIKAN_MESIN:
      return {
        ...state,
        perbaikan_mesin: action.payload,
        loading: true,
      };
    default:
      return state;
  }
}
