import {GET_AREA} from '../../../actions/customer/area/types';

const initialState = {
  area: '',
  id: '',
  loading: true,
  updateData: {},
};

export default function (state = initialState, action) {
  switch (action.type) {
    case GET_AREA:
      return {
        ...state,
        area: action.payload,
        loading: false,
      };

    default:
      return state;
  }
}
