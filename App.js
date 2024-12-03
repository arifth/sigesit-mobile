// import library
import React from 'react';
import {LogBox} from 'react-native';
import AppNavigation from './src/navigation';
import {Provider} from 'react-redux';
import store from './src/store';
import {registerRootComponent} from 'expo';

// hide yellow box
LogBox.ignoreAllLogs();

const App = () => {
  return (
    <Provider store={store}>
      <AppNavigation />
    </Provider>
  );
};

export default App;

registerRootComponent(App);
