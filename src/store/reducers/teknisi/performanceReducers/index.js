import {GET_PERFORMANCE} from '../../../actions/teknisi/performance/types';

const initialState = {
  performance: '',
  loading: false,
};

export default function (state = initialState, action) {
  switch (action.type) {
    case GET_PERFORMANCE:
      return {
        ...state,
        performance: action.payload,
        loading: true,
      };
    default:
      return state;
  }
}
