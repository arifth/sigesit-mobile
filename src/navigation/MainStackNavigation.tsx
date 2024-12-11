// library
import { createNativeStackNavigator, NativeStackNavigationProp } from '@react-navigation/native-stack';
import colors from '../styles/colors';
import { TouchableOpacity } from 'react-native';
import React from "react-native-vector-icons"

// screen
import ProfileScreen from '../screen/Profile';
import Splashscreen from '../screen/Splashscreen';
import LoginScreen from '../screen/Auth/login';
import RegisterScreen from '../screen/Auth/register';
import VerifikasiOTPScreen from '../screen/Auth/VerifikasiOTP';
import DetailTaskScreen from '../screen/Task/DetailTask';
import SendDataAbsenScreen from '../screen/Task/SendDataAbsen';
import AbsenCheckoutScreen from '../screen/Task/AbsenCheckout';
import CheckinScreen from '../screen/Checkin';
import MapsScreen from '../screen/Task/Maps';
import BerandaClientScreen from '../screen/Client/Beranda';
import EditProfileScreen from '../screen/Client/Profile/EditProfile';
import EditProfileTeknisiScreen from '../screen/Profile/EditProfile';
import ScanAddMesinScreen from '../screen/Client/ScanAddMesin';
import ListMesinScreen from '../screen/Client/ListMesin';
import ListPerbaikan from '../screen/Client/ListPerbaikan';
import HistoryAbsenScreen from '../screen/Checkin/HistoryAbsen';
import TambahPerbaikanScreen from '../screen/Client/ListPerbaikan/TambahPerbaikan';
import HistoryMesin from '../screen/Client/ListMesin/HistoryMesin';
import DetailPerbaikan from '../screen/Client/ListPerbaikan/DetailPerbaikan';
import PerformanceScreen from '../screen/Performance';
import Penilaian from '../screen/Client/Penilaian';
import ProfileScreens from '../screen/Client/Profile';
import BuktiTransferScreen from '../screen/Client/ListPerbaikan/BuktiTransfer';
import barcodeScreen from '../screen/Client/Barcode';
import TrackingScreen from '../screen/Client/ListPerbaikan/Tracking';
import HomeTabs from './BottomStackNavigation';
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store';

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Profile: undefined;
  Tugas: undefined;
  VerifikasiOTP: undefined;
  Checkin: undefined;
  Performance: undefined;
  HistoryAbsen: undefined;
  DetailTask: undefined;
  MapsAbsen: undefined;
  SendAbsen: undefined;
  ScanAddMesin: undefined;
  AbsenCheckout: undefined;
  MainHome: undefined;
  Client: undefined;
  EditProfile: undefined;
  Barcode: undefined;
  EditProfileTeknisi: undefined;
  ListMesin: undefined;
  Penilaian: undefined;
  HistoryMesin: undefined;
  ListPerbaikan: undefined;
  TambahPerbaikan: undefined;
  DetailPerbaikan: undefined;
  BuktiTransfer: undefined;
  ProfileCustomer: undefined;
  Tracking: undefined;
};

export interface PageProps<T extends keyof RootStackParamList> { // T is one of Home|PasswordAdd
  navigation: NativeStackNavigationProp<RootStackParamList, T>;
}


const MainStackNavigation = (props: any) => {

  const Stack = createNativeStackNavigator<RootStackParamList>();
  const { loginCreds } = useAppSelector(state => state.dataAuth)
  const { isLoggedIn } = loginCreds

  useEffect(() => { console.log(isLoggedIn) }, [isLoggedIn])

  return (
    <Stack.Navigator initialRouteName={isLoggedIn ? "MainHome" : "Login"}>
      {
        !isLoggedIn ? (
          <>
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
          </>
        ) : (
          <>

            <Stack.Screen
              name="MainHome"
              component={HomeTabs}
              options={{
                headerShown: false,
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
            {/* <AuthorizedStack.Screen
        name="Tugas"
        component={TaskScreen}
        options={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          title: 'List Task',
        }}
      /> */}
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
              options={({ navigation }: any) => ({
                headerStyle: {
                  backgroundColor: colors.primary,
                },
                headerTintColor: '#fff',
                title: 'Absensi',
                headerRight: () => (
                  <TouchableOpacity
                    onPress={() => {
                      navigation.navigate('HistoryAbsen');
                    }}>
                    {/* <Icons name="file-text" size={20} color={colors.white} /> */}
                  </TouchableOpacity>
                ),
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
          </>
        )
      }
    </Stack.Navigator>)
}

export default MainStackNavigation;
