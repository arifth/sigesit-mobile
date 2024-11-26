// library
import React, {useState, useEffect} from 'react';
import {Alert, Text, TouchableOpacity, View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Icons from 'react-native-vector-icons/Feather';
import colors from '../styles/colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {APP_ENV} from '@env';

// screen
import TaskScreen from '../pages/Task';
import CutiScreen from '../pages/Performance';
import ProfileScreen from '../pages/Profile';
import BerandaScreen from '../pages/Beranda';
import Splashscreen from '../pages/Splashscreen';
import LoginScreen from '../pages/Auth/login';
import RegisterScreen from '../pages/Auth/register';
import VerifikasiOTPScreen from '../pages/Auth/VerifikasiOTP';
import DetailTaskScreen from '../pages/Task/DetailTask';
import SendDataAbsenScreen from '../pages/Task/SendDataAbsen';
import AbsenCheckoutScreen from '../pages/Task/AbsenCheckout';
import CheckinScreen from '../pages/Checkin';
import MapsScreen from '../pages/Task/Maps';
import BerandaClientScreen from '../pages/Client/Beranda';
import EditProfileScreen from '../pages/Client/Profile/EditProfile';
import EditProfileTeknisiScreen from '../pages/Profile/EditProfile';
import ScanAddMesinScreen from '../pages/Client/ScanAddMesin';
import ListMesinScreen from '../pages/Client/ListMesin';
import ListPerbaikan from '../pages/Client/ListPerbaikan';
import HistoryAbsenScreen from '../pages/Checkin/HistoryAbsen';
import TambahPerbaikanScreen from '../pages/Client/ListPerbaikan/TambahPerbaikan';
import HistoryMesin from '../pages/Client/ListMesin/HistoryMesin';
import DetailPerbaikan from '../pages/Client/ListPerbaikan/DetailPerbaikan';
import PerformanceScreen from '../pages/Performance';
import Penilaian from '../pages/Client/Penilaian';
import ProfileScreens from '../pages/Client/Profile';
import BuktiTransferScreen from '../pages/Client/ListPerbaikan/BuktiTransfer';
import barcodeScreen from '../pages/Client/Barcode';
import TrackingScreen from '../pages/Client/ListPerbaikan/Tracking';
import {useDispatch} from 'react-redux';
import {connectToSocket} from '../store/actions/socket';
import io from 'socket.io-client';
import {useGetTodosQuery} from '../store/service';
import {useLoginAsUserQuery} from '../store/useCase/auth/authService';

// stack navigation
const Stack = createNativeStackNavigator();

const AppNavigation = props => {
  // const {data: todos} = useGetTodosQuery();
  const {data: products} = useLoginAsUserQuery();

  console.log('nge fetch ga gaess? ', products);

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

const MainStackNavigation = props => {
  return (
    <Stack.Navigator initialRouteName={props.initialRoute}>
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Register"
        component={RegisterScreen}
        options={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          title: 'Register',
        }}
      />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          title: 'Profile',
        }}
      />
      <Stack.Screen
        name="Tugas"
        component={TaskScreen}
        options={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          title: 'List Task',
        }}
      />
      <Stack.Screen
        name="VerifikasiOTP"
        component={VerifikasiOTPScreen}
        options={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          title: 'Verifikasi OTP',
        }}
      />
      <Stack.Screen
        name="Checkin"
        component={CheckinScreen}
        options={({navigation}) => ({
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          title: 'Absensi',
          headerRight: () => {
            return (
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('HistoryAbsen');
                }}>
                <Icons name="file-text" size={20} color={colors.white} />
              </TouchableOpacity>
            );
          },
        })}
      />
      <Stack.Screen
        name="Performance"
        component={PerformanceScreen}
        options={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          title: 'Performance',
        }}
      />
      <Stack.Screen
        name="HistoryAbsen"
        component={HistoryAbsenScreen}
        options={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          title: 'History Absensi',
        }}
      />
      <Stack.Screen
        name="DetailTask"
        component={DetailTaskScreen}
        options={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          title: 'Detail Task',
        }}
      />
      <Stack.Screen
        name="MapsAbsen"
        component={MapsScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="SendAbsen"
        component={SendDataAbsenScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ScanAddMesin"
        component={ScanAddMesinScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="AbsenCheckout"
        component={AbsenCheckoutScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="MainHome"
        component={BerandaScreen}
        options={{
          headerShown: false,
        }}
      />

      {/* client */}
      <Stack.Screen
        name="Client"
        component={BerandaClientScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          title: 'Edit Profile',
        }}
      />
      <Stack.Screen
        name="Barcode"
        component={barcodeScreen}
        options={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          title: 'Barcode',
        }}
      />
      <Stack.Screen
        name="EditProfileTeknisi"
        component={EditProfileTeknisiScreen}
        options={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          title: 'Edit Profile',
        }}
      />
      <Stack.Screen
        name="ListMesin"
        component={ListMesinScreen}
        options={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          title: 'List Mesin',
        }}
      />
      <Stack.Screen
        name="Penilaian"
        component={Penilaian}
        options={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          title: 'Penilaian',
        }}
      />
      <Stack.Screen
        name="HistoryMesin"
        component={HistoryMesin}
        options={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          title: 'History Mesin',
        }}
      />
      <Stack.Screen
        name="ListPerbaikan"
        component={ListPerbaikan}
        options={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          title: 'List Perbaikan',
        }}
      />
      <Stack.Screen
        name="TambahPerbaikan"
        component={TambahPerbaikanScreen}
        options={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          title: 'Tambah Perbaikan',
        }}
      />
      <Stack.Screen
        name="DetailPerbaikan"
        component={DetailPerbaikan}
        options={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          title: 'Detail Perbaikan',
        }}
      />
      <Stack.Screen
        name="BuktiTransfer"
        component={BuktiTransferScreen}
        options={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          title: 'Bukti Transfer',
        }}
      />
      <Stack.Screen
        name="ProfileCustomer"
        component={ProfileScreens}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Tracking"
        component={TrackingScreen}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigation;
