import {
  CHECKIN_TASK_CUST,
  CHECKOUT_TASK,
  GET_TASK,
  REPORT_TASK_CUST,
  START_TASK,
} from '../../../actions/teknisi/task/types';

const initialState = {
  task: '',
  id: '',
  loading: true,
  updateData: {},
  start_task: '',
  checkout_task: '',
  checkin_task: '',
  report_task: '',
};

export default function (state = initialState, action) {
  switch (action.type) {
    case GET_TASK:
      return {
        ...state,
        task: action.payload,
        loading: false,
      };
    case START_TASK:
      return {
        ...state,
        start_task: action.payload,
        loading: false,
      };
    case CHECKIN_TASK_CUST:
      return {
        ...state,
        checkin_task: action.payload,
        loading: false,
      };
    case REPORT_TASK_CUST:
      return {
        ...state,
        report_task: action.payload,
        loading: false,
      };
    case CHECKOUT_TASK:
      return {
        ...state,
        checkout_task: action.payload,
        loading: false,
      };
    default:
      return state;
  }
}
