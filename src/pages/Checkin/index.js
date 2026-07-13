import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  Image,
  Dimensions,
  TouchableOpacity,
  Alert,
} from 'react-native';
import colors from '../../styles/colors';
import axios from 'axios';
import {ENV} from '../../config/env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import moment from 'moment';
import * as Location from 'expo-location';
import Geocoder from 'react-native-geocoding';
import LoadingComp from '../../component/LoadingComp';

const CheckinScreen = ({navigation}) => {
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState(null);
  const [state, setState] = useState({
    markerDescription: '',
  });
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [profile, setProfile] = useState('');
  const [messageCheckin, setMessageCheckIn] = useState('');
  let mapRef = useRef(null);

  useEffect(() => {
    async function getDataLogin() {
      try {
        const token = await AsyncStorage.getItem('user_token');
        getUser(token);
        setToken(token);
      } catch (e) {
        ////console.log(e)
      }
    }
    getDataLogin();
    handleUserLocation();
  }, []);

  const handleUserLocation = async () => {
    try {
      const {status} = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.log('location permission denied');
        return;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const region = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        latitudeDelta: 0.0092,
        longitudeDelta: 0.0081,
      };
      console.log(region, 'region');
      setLongitude(region.longitude);
      setLatitude(region.latitude);
      console.log(latitude);
      Geocoder.init('AIzaSyAZczYCZRhZaO5n6CvabgPjDaxSqjMUD30');
      Geocoder.from({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      })
        .then(addressJson => {
          const _location = addressJson.results[0].formatted_address;
          setState({
            markerDescription: _location,
          });
        })
        .catch(error => console.log('err geo', error));
      setTimeout(() => {
        mapRef.current?.animateToRegion(region);
      }, 10);
    } catch (error) {
      console.log(error, 'gagal berubah');
    }
  };

  const absenCheckin = token => {
    setLoading(true);
    let data = {
      employeeId: profile?.id,
      latitude: parseFloat(latitude)
        ? parseFloat(latitude)
        : parseFloat(-6.2027485),
      longitude: parseFloat(longitude)
        ? parseFloat(longitude)
        : parseFloat(106.3278893),
      categoryId: 1,
      checkInTime: moment().format('YYYY-MM-DD HH:mm:ss Z'),
    };

    axios
      .post(`${ENV.APP_ENV}/v1/attendance/in`, data, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
        },
      })
      .then(res => {
        navigation.goBack();
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        Alert.alert('Peringatan', err.response.data.message);
        setLoading(false);
      });
  };

  const absenCheckOut = token => {
    // setLoading(true);
    let data = {
      employeeId: profile?.id,
      latitude: parseFloat(latitude)
        ? parseFloat(latitude)
        : parseFloat(-6.2027485),
      longitude: parseFloat(longitude)
        ? parseFloat(longitude)
        : parseFloat(106.3278893),
      checkOutTime: moment().format('YYYY-MM-DD HH:mm:ss Z'),
    };
    console.log(data, 'data');
    axios
      .post(`${ENV.APP_ENV}/v1/attendance/out`, data, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
        },
      })
      .then(res => {
        navigation.goBack();
        setLoading(false);
      })
      .catch(err => {
        Alert.alert('Peringatan', err.response.data.message);
        setLoading(false);
      });
  };

  // user
  const getUser = token => {
    axios
      .get(`${ENV.APP_ENV}/v1/user/`, {
        headers: {
          Authorization: 'Bearer ' + token,
          Accept: 'application/json',
        },
      })
      .then(res => {
        console.log(res, 'user');
        setProfile(res.data.data);
      })
      .catch(err => {
        Alert.alert('Peringatan', err.response.data.message);
      });
  };

  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      <LoadingComp loading={loading} />
      <View
        style={{
          alignItems: 'center',
          marginTop: Dimensions.get('screen').height * 0.09,
        }}>
        <Image
          source={
            profile?.image == null
              ? require('../../assets/images/profile.png')
              : {uri: profile?.image}
          }
          style={{width: 90, height: 90, borderRadius: 90}}
        />

        <Text
          style={{
            color: colors.black,
            fontFamily: 'Poppins-SemiBold',
            fontSize: 14,
            marginTop: 15,
            textAlign: 'center',
          }}>
          {profile?.fullName}
        </Text>
        <Text
          style={{
            color: colors.black,
            fontFamily: 'Poppins-SemiBold',
            fontSize: 14,
            marginTop: 5,
            textAlign: 'center',
          }}>
          {moment().format('D MMMM YYYY HH:mm:ss Z')}
        </Text>

        <View style={{flexDirection: 'row'}}>
          <TouchableOpacity
            onPress={() => {
              absenCheckin(token);
            }}
            style={{
              backgroundColor: colors.primary,
              marginTop: Dimensions.get('screen').height * 0.1,
              width: Dimensions.get('screen').width * 0.4,
              height: 45,
              borderRadius: 10,
            }}>
            <Text
              style={{
                textAlign: 'center',
                marginTop: 12,
                fontFamily: 'Poppins-Regular',
                color: colors.white,
              }}>
              Check In
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              absenCheckOut(token);
            }}
            disabled={messageCheckin == null ? true : false}
            style={{
              backgroundColor: colors.primary,
              marginTop: Dimensions.get('screen').height * 0.1,
              width: Dimensions.get('screen').width * 0.4,
              height: 45,
              marginLeft: 8,
              borderRadius: 10,
            }}>
            <Text
              style={{
                textAlign: 'center',
                marginTop: 12,
                fontFamily: 'Poppins-Regular',
                color: colors.white,
              }}>
              Check Out
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default CheckinScreen;
