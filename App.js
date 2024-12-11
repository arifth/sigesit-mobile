// import library
import React from 'react';
import {LogBox} from 'react-native';
import AppNavigation from './src/navigation';
import {Provider} from 'react-redux';
import store from './src/store';
import {registerRootComponent} from 'expo';
import * as SplashScreen from 'expo-splash-screen';

// hide yellow box
LogBox.ignoreAllLogs();

SplashScreen.preventAutoHideAsync();

const App = () => {
  return (
    <Provider store={store}>
      <AppNavigation hideSplashScreen={SplashScreen.hideAsync} />
    </Provider>
  );
};

export default App;

registerRootComponent(App);
