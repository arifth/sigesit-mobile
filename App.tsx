import React from 'react';
import {LogBox} from 'react-native';
import AppNavigation from './src/navigation';
import {Provider} from 'react-redux';
import store from './src/store/store';
import {useCachedResources} from './src/hooks/useCachedResources';

LogBox.ignoreAllLogs();

const App = () => {
  const isLoadingComplete = useCachedResources();

  if (!isLoadingComplete) {
    return null;
  }

  return (
    <Provider store={store}>
      <AppNavigation />
    </Provider>
  );
};

export default App;
