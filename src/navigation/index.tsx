// library
import React, { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { APP_ENV, URL_SOCKET } from '@env';

import Splashscreen from '../pages/Splashscreen';
import { useDispatch } from 'react-redux';
import { connectToSocket } from '../store/actions/socket';
import io from 'socket.io-client';
import MainStackNavigation from './MainStackNavigation';


const AppNavigation = () => {
  // const { navigation } = props;
  const [loading, setLoading] = useState(true);

  const [token, setToken] = useState(null);
  const [initialRoute, setInitialRoute] = useState('Login');
  const [role, setRole] = useState(null);

  const dispatch = useDispatch();

  const getToken = async () => {
    const token = await AsyncStorage.getItem('user_token');
    const role = await AsyncStorage.getItem('role');
    // setToken(token);
    // setRole(role);
    console.log(token);
    console.log(role);
    if (role === null && token === null) {
      setInitialRoute('Login');
    } else if (role == 'customer') {
      setInitialRoute('Client');
    } else if (role == 'teknisi') {
      setInitialRoute('MainHome');
    }
  };

  // const checkAuth = () => {
  //   axios
  //     .get(`${APP_ENV}/v1/check-auth`, {
  //       headers: {
  //         Authorization: 'Bearer ' + token,
  //         Accept: 'application/json',
  //       },
  //     })
  //     .then(res => {
  //       console.log(res);
  //     })
  //     .catch(async err => {
  //       Alert.alert('Error', err.response.data.message, [
  //         {
  //           text: 'ok',
  //           onPress: navigation.navigate('Login'),
  //         },
  //       ]);
  //       await AsyncStorage.removeItem('user_token');
  //       await AsyncStorage.removeItem('role');
  //       navigation.reset({
  //         index: 0,
  //         routes: [{ name: 'Login' }],
  //       });
  //     });
  // };

  // useEffect(() => {
  //   getToken();
  //   checkAuth();

  // socket
  // const newSocket = io(URL_SOCKET, {
  //   path: '/live-tracking/v1',
  // });
  // dispatch(connectToSocket(newSocket));
  // setTimeout(() => {
  //   setLoading(!loading);
  // }, 4000);
  // return () => {
  //   newSocket.close();
  // };
  // }, []);

  // if (loading) {
  //   return <Splashscreen />;
  // }

  return (
    <NavigationContainer>
      <MainStackNavigation token={token} initialRoute={initialRoute} />
    </NavigationContainer>
  );
};

export default AppNavigation;
