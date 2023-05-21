// import library
import React from 'react';
import {LogBox} from 'react-native';
import AppNavigation from './src/navigation';
import {Provider} from 'react-redux';
import store from './src/store/store';

// hide yellow box
LogBox.ignoreAllLogs();

// main function
const App = () => {
  // main return
  return (
    <Provider store={store}>
      <AppNavigation />
    </Provider>
  );
};

export default App;
