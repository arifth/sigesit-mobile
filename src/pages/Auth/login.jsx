import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
  FlatList,
  TextInput,
} from 'react-native';
import colors from '../../styles/colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {ENV} from '../../config/env';
import LoadingComp from '../../component/LoadingComp';
import {RFValue} from 'react-native-responsive-fontsize';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {loginAction} from '../../store/actions/customer/auth';
import {connect, useSelector} from 'react-redux';
import {useLoginAsUserMutation} from '../../store/useCase/auth/authService';

const LoginScreen = ({navigation}) => {
  const [hidePass, setHidePass] = useState(true);
  const loading = useSelector(state => state.dataAuth.loading);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginAsUser, {isLoading}] = useLoginAsUserMutation();
  const stateAuth = useSelector(state => state.dataAuth);

  const loginApps = async () => {
    let dataLogin = {
      userId: username,
      password: password,
    };

    await loginAsUser(dataLogin)
      .unwrap()
      .then(val => {
        navigation.navigate('MainHome');
      });
  };

  return (
    <View style={styles.container}>
      <LoadingComp loading={loading} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.contentHeader}>
          <View
            style={{
              paddingHorizontal: 15,
              marginTop: Dimensions.get('screen').height * 0.08,
            }}>
            <Text
              style={{
                color: colors.white,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(16),
              }}>
              Selamat Datang
            </Text>

            <Text
              style={{
                color: colors.white,
                fontFamily: 'Poppins-Regular',
                fontSize: RFValue(14),
              }}>
              Di aplikasi sigesit
            </Text>
          </View>
        </View>
        <View style={{alignItems: 'center', top: -45}}>
          <View
            style={{
              backgroundColor: colors.white,
              width: Dimensions.get('screen').width * 0.9,
              elevation: 3,
              borderRadius: 8,
            }}>
            <View
              style={{paddingHorizontal: 15, marginTop: 15, marginBottom: 15}}>
              <Text
                style={{
                  color: colors.primary,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(14),
                }}>
                Login
              </Text>
            </View>

            <View style={{paddingHorizontal: 15, marginBottom: 10}}>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(14),
                }}>
                Username
              </Text>
            </View>

            <View style={{alignItems: 'center', marginBottom: 15}}>
              <View
                style={{
                  borderWidth: 1,
                  width: Dimensions.get('screen').width * 0.8,
                  borderRadius: 5,
                  height: 48,
                }}>
                <TextInput
                  value={username}
                  placeholder={'Masukan username anda'}
                  placeholderTextColor={colors.black}
                  allowFontScaling={false}
                  onChangeText={value => {
                    setUsername(value);
                  }}
                  style={{color: colors.black, fontSize: 12, flex: 1}}
                />
              </View>
            </View>

            <View style={{paddingHorizontal: 15, marginBottom: 10}}>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(14),
                }}>
                Password
              </Text>
            </View>

            <View style={{alignItems: 'center', marginBottom: 15}}>
              <View
                style={{
                  borderWidth: 1,
                  width: Dimensions.get('screen').width * 0.8,
                  borderRadius: 5,
                  height: 48,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <TextInput
                  value={password}
                  placeholder={'Masukan password anda'}
                  placeholderTextColor={colors.black}
                  secureTextEntry={hidePass == true ? true : false}
                  onChangeText={value => {
                    setPassword(value);
                  }}
                  allowFontScaling={false}
                  style={{color: colors.black, fontSize: 12, flex: 1}}
                />

                <View
                  style={{
                    alignItems: 'center',
                    marginRight: 15,
                    marginTop: 15,
                  }}>
                  <Icon
                    name={hidePass ? 'eye-slash' : 'eye'}
                    size={18}
                    color={colors.black}
                    onPress={() => setHidePass(!hidePass)}
                  />
                </View>
              </View>
            </View>

            <View
              style={{alignItems: 'center', marginTop: 8, marginBottom: 15}}>
              <TouchableOpacity
                style={{
                  backgroundColor: colors.primary,
                  width: Dimensions.get('screen').width * 0.8,
                  borderRadius: 5,
                }}
                onPress={() => {
                  loginApps();
                }}>
                <View
                  style={{
                    alignItems: 'center',
                    marginTop: 8,
                    marginBottom: 10,
                  }}>
                  <Text
                    style={{
                      color: colors.white,
                      fontFamily: 'Poppins-Regular',
                      fontSize: RFValue(14),
                      marginTop: 5,
                    }}>
                    Login
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={{height: 50}} />

        <View
          style={{
            marginTop: Dimensions.get('screen').height * 0.12,
          }}>
          <View style={styles.wrapperText}>
            <View style={styles.wrapperDescText}>
              <Text style={styles.textDesc}>Don’t Have an Account? </Text>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('Register');
                }}>
                <Text style={[styles.textDesc, {color: colors.primary}]}>
                  Signup
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  contentHeader: {
    backgroundColor: colors.primary,
    height: Dimensions.get('screen').height * 0.25,
  },
  contentImage: {
    alignItems: 'center',
    marginTop: Dimensions.get('screen').height * 0.05,
  },
  textDesc: {
    color: colors.black,
    textAlign: 'center',
    marginTop: 10,
  },
  wrapperText: {
    alignItems: 'center',
  },
  wrapperDescText: {
    flexDirection: 'row',
  },
});
