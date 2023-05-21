import {
  GET_PROFILE,
  UPDATE_PROFILE,
} from '../../../actions/customer/profile/types';

const initialState = {
  profile: '',
  id: '',
  loading: true,
  updateData: {},
};

export default function (state = initialState, action) {
  switch (action.type) {
    case GET_PROFILE:
      return {
        ...state,
        profile: action.payload,
        loading: false,
      };
    case UPDATE_PROFILE:
      return {
        ...state,
        updateData: action.payload,
      };

    default:
      return state;
  }
}
