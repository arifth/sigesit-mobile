// Membuat action untuk connect socket
export const connectToSocket = data => {
  return {
    type: 'CONNECT',
    payload: data,
  };
};

export const disconnectFromSocket = () => {
  return {
    type: 'DISCONNECT',
  };
};
