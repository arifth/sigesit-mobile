import {GET_CATEGORY} from '../../../actions/customer/category/types';

const initialState = {
  category: '',
  id: '',
  loading: true,
  updateData: {},
};

export default function (state = initialState, action) {
  switch (action.type) {
    case GET_CATEGORY:
      return {
        ...state,
        category: action.payload,
        loading: false,
      };

    default:
      return state;
  }
}
