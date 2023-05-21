const initialState = {};

// Membuat reducer untuk socket
export default function (state = initialState, action) {
  const {type, payload} = action;
  switch (type) {
    case 'CONNECT':
      return payload;
    case 'DISCONNECT':
      state.disconnect();
      return;
    default:
      return {
        ...state,
      };
  }
}
