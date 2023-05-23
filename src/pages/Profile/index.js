import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
} from 'react-native';
import colors from '../../styles/colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {APP_ENV} from '@env';
import {connect, useSelector, useDispatch} from 'react-redux';
import {logoutAction} from '../../store/actions/customer/auth';
import {useIsFocused} from '@react-navigation/native';
import {
  disconnectFromSocket,
  connectToSocket,
} from '../../store/actions/socket';
import io from 'socket.io-client';

const ProfileScreen = ({navigation, logoutAction, route}) => {
  // console.log(route.params, 'params');
  let socket;
  const [token, setToken] = useState(null);
  const [profile, setProfile] = useState('');
  const isFocused = useIsFocused();
  const dispatch = useDispatch();

  useEffect(() => {
    // get data login
    async function getDataLogin() {
      try {
        const token = await AsyncStorage.getItem('user_token');

        setToken(token);
        if (isFocused) {
          getUser(token);
        }
      } catch (e) {
        ////console.log(e)
      }
    }
    socket = io('https://sigesit.asidikrdn.my.id/live-tracking/v1', {
      path: '/live-tracking/v1',
    });
    dispatch(connectToSocket(socket));
    getDataLogin();
    return () => {
      if (socket) socket.disconnect();
    };
  }, [isFocused]);

  // user
  const getUser = token => {
    axios
      .get(`${APP_ENV}/v1/user/`, {
        headers: {
          Authorization: 'Bearer ' + token,
          Accept: 'application/json',
        },
      })
      .then(res => {
        setProfile(res.data.data);
      })
      .catch(err => {
        Alert.alert(err.response.data.message, 'error');
      });
  };

  // const disconnectSocket = () => {
  //   // socket
  // };

  const goLogout = async () => {
    logoutAction(navigation);
  };

  return (
    <View style={styles.container}>
      <View style={styles.wrapperImg}>
        <Image
          source={
            profile?.image == null
              ? require('../../assets/images/profile.png')
              : {uri: profile?.image}
          }
          style={
            profile?.image == null
              ? styles.img
              : {borderRadius: 90, width: 120, height: 120}
          }
        />

        <View style={styles.wrapperTxt}>
          <Text style={styles.txtContent}>{profile?.fullName}</Text>
          <Text style={styles.txtContent1}>{profile?.userId}</Text>
        </View>
      </View>

      <TouchableOpacity
        onPress={() => {
          navigation.navigate('EditProfileTeknisi');
        }}
        style={{marginTop: 35, paddingHorizontal: 15}}>
        <Text
          style={{
            color: colors.gray11,
            fontFamily: 'Poppins-Regular',
            fontSize: 18,
          }}>
          Edit Profile
        </Text>
        <View
          style={{
            borderBottomWidth: 1,
            marginTop: 15,
            borderBottomColor: colors.gray11,
          }}
        />
      </TouchableOpacity>

      {/* <TouchableOpacity style={{marginTop: 20, paddingHorizontal: 15}}>
        <Text
          style={{
            color: colors.gray11,
            fontFamily: 'Poppins-Regular',
            fontSize: 18,
          }}>
          Ganti Password
        </Text>
        <View
          style={{
            borderBottomWidth: 1,
            marginTop: 15,
            borderBottomColor: colors.gray11,
          }}
        />
      </TouchableOpacity> */}

      <View
        style={{
          position: 'absolute',
          bottom: 25,
          width: '100%',
          alignItems: 'center',
        }}>
        <TouchableOpacity
          onPress={() => {
            goLogout();
          }}
          style={{
            backgroundColor: colors.white,
            elevation: 1,
            width: Dimensions.get('screen').width * 0.9,
            height: 48,
            borderRadius: 8,
            marginHorizontal: 4,
            marginVertical: 4,
          }}>
          <View style={{alignItems: 'center', marginTop: 15}}>
            <View style={{flexDirection: 'row'}}>
              <Image
                source={require('../../assets/icons/logout.png')}
                style={{width: 20, height: 20}}
              />
              <Text
                style={{
                  color: colors.red,
                  marginLeft: 15,
                  fontFamily: 'Poppins-Regular',
                  fontSize: 14,
                }}>
                Logout
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const mapStateToProps = state => {
  return {
    dataAuth: state.dataAuth,
  };
};

const mapDispatchToProps = {
  logoutAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(ProfileScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  wrapperImg: {
    alignItems: 'center',
    marginTop: Dimensions.get('screen').height * 0.1,
  },
  img: {
    width: 120,
    height: 120,
  },
  wrapperTxt: {
    alignItems: 'center',
  },
  txtContent: {
    color: colors.container3,
    marginTop: 25,
    textAlign: 'center',
    fontFamily: 'Poppins-Regular',
    fontSize: 20,
  },
  txtContent1: {
    color: colors.container3,
    fontFamily: 'Poppins-Regular',
    fontSize: 20,
    textAlign: 'center',
  },
});
