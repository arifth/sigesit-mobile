// library
import React, { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { NavigationContainer, NavigationContainerProps } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { APP_ENV, URL_SOCKET } from '@env';

import Splashscreen from '../screen/Splashscreen';
import { connectToSocket } from '../store/actions/socket';
import io from 'socket.io-client';
import MainStackNavigation from './MainStackNavigation';
import { useAppDispatch } from '../store';
import { login } from '../store/useCase/auth/auth';


const AppNavigation = (props: { navigation: any, hideSplashScreen: any }) => {
  const { navigation, hideSplashScreen } = props;
  const [token, setToken] = useState(null);
  const [initialRoute, setInitialRoute] = useState('Login');
  const [role, setRole] = useState(null);

  const dispatch = useAppDispatch()

  const getToken = async () => {
    const token = await AsyncStorage.getItem('user_token');
    const role = await AsyncStorage.getItem('role');
    if (role === null && token === null) {
      setInitialRoute('Login');
    } else if (role == 'customer') {
      setInitialRoute('Client');
    } else if (role == 'teknisi') {
      setInitialRoute('MainHome');
    }
  };



  useEffect(() => {
    const checkAuth = async () => {
      try {
        await axios
          .get(`${APP_ENV}/api/v1/check-auth`, {
            headers: {
              Authorization: 'Bearer ' + token,
              Accept: 'application/json',
            },
          }).then(val => {
            dispatch(login(val?.data?.data))
          })

      } catch (error: any) {
        Alert.alert('Error', error.response.data.message, [
          {
            text: 'ok',
            onPress: navigation.navigate('Login'),
          },
        ]);
        await AsyncStorage.removeItem('user_token');
        await AsyncStorage.removeItem('role');
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      }
    };
    checkAuth()
    setTimeout(() => {
      hideSplashScreen()
    }, 5000);
  }, [])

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
