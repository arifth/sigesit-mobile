// library
import React, {useState, useEffect} from 'react';
import {Alert} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {APP_ENV} from '@env';

import Splashscreen from '../pages/Splashscreen';
import {useDispatch} from 'react-redux';
import {connectToSocket} from '../store/actions/socket';
import io from 'socket.io-client';
import MainStackNavigation from './MainStackNavigation';

// stack navigation
const Stack = createNativeStackNavigator();

const AppNavigation = props => {
  // const {data: todos} = useGetTodosQuery();

  const {navigation} = props;
  // state loading
  const [loading, setLoading] = useState(true);

  const [token, setToken] = useState(null);
  // state initial route
  const [initialRoute, setInitialRoute] = useState(null);
  // state role
  const [role, setRole] = useState(null);

  const dispatch = useDispatch();

  useEffect(() => {
    async function getToken() {
      const token = await AsyncStorage.getItem('user_token');
      const role = await AsyncStorage.getItem('role');
      setToken(token);
      setRole(role);
      console.log(token);
      console.log(role);
      if (role == null && token == null) {
        setInitialRoute('Login');
      } else if (role == 'customer') {
        setInitialRoute('Client');
      } else if (role == 'teknisi') {
        setInitialRoute('MainHome');
      }
    }
    getToken();
    checkAuth();
    // socket
    const newSocket = io('https://sigesit.asidikrdn.my.id/live-tracking/v1', {
      path: '/live-tracking/v1',
    });
    dispatch(connectToSocket(newSocket));
    setTimeout(() => {
      setLoading(!loading);
    }, 4000);

    return () => {
      newSocket.close();
    };
  }, []);

  const checkAuth = () => {
    axios
      .get(`${APP_ENV}/v1/check-auth`, {
        headers: {
          Authorization: 'Bearer ' + token,
          Accept: 'application/json',
        },
      })
      .then(res => {
        console.log(res);
      })
      .catch(async err => {
        Alert.alert('Error', err.response.data.message, [
          {
            text: 'ok',
            onPress: navigation.navigate('Login'),
          },
        ]);
        await AsyncStorage.removeItem('user_token');
        await AsyncStorage.removeItem('role');
        navigation.reset({
          index: 0,
          routes: [{name: 'Login'}],
        });
      });
  };

  if (loading) {
    return <Splashscreen />;
  }

  return (
    <NavigationContainer>
      <MainStackNavigation token={token} initialRoute={initialRoute} />
    </NavigationContainer>
  );
};

export default AppNavigation;
