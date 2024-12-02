import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  TouchableOpacity,
  Alert,
  FlatList,
  ScrollView,
  PermissionsAndroid,
} from 'react-native';
import colors from '../../styles/colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {APP_ENV} from '@env';
import {useIsFocused} from '@react-navigation/native';
import Geolocation from 'react-native-geolocation-service';
import Geocoder from 'react-native-geocoding';
import {useSelector} from 'react-redux';
import {useAppSelector} from '../../store/store';

const BerandaScreen = ({navigation}) => {
  const {fullName, id} = useAppSelector(state => state.dataAuth.loginCreds);
  let mapRefCurrent = useRef(null);
  const [token, setToken] = useState(null);
  const [profile, setProfile] = useState('');
  const isFocused = useIsFocused();
  const socket = useSelector(state => state.socket);
  console.log(socket);
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');

  useEffect(() => {
    // get data login
    async function getDataLogin() {
      try {
        const token = await AsyncStorage.getItem('user_token');
        if (isFocused) {
          getUser(token);
        }
        setToken(token);
      } catch (e) {
        //////console.log(e)
      }
    }
    getLocation();
    getDataLogin();
    Geolocation.getCurrentPosition(
      async position => {
        const region = {
          latitude: parseFloat(position.coords.latitude),
          longitude: parseFloat(position.coords.longitude),
          latitudeDelta: 0.0092,
          longitudeDelta: 0.0081,
        };
        setLatitude(region.latitude);
        setLongitude(region.longitude);
        // tanpa JSON Stringify
        Geocoder.init('AIzaSyAZczYCZRhZaO5n6CvabgPjDaxSqjMUD30');
        Geocoder.from({
          latitude: parseFloat(position.coords.latitude),
          longitude: parseFloat(position.coords.longitude),
        })
          .then(addressJson => {
            //console.log(addressJson, 'addre json');
            const _location = addressJson.results[0].formatted_address;
            //console.log(_location);
          })
          .catch(error => {
            // console.log('err geo', error)
          });
        setTimeout(() => {
          // this.map.animateToRegion(region);
          mapRefCurrent.current?.animateToRegion(region);
        }, 10);
      },
      error => {
        //console.log(error, 'error nih guys');
      },
      {enableHighAccuracy: true, timeout: 20000, maximumAge: 1000},
    );
    updateSocket();
  }, [isFocused]);

  const updateSocket = () => {
    if (!socket) return;
    let position = {
      id: profile?.id,
      fullName: profile?.fullName,
      areaId: profile?.areaId,
      latitude: latitude,
      longitude: longitude,
    };
    const promise = new Promise((resolve, reject) => {
      socket.emit('updateLocation', position, function (response) {
        console.log(response, 's');
        resolve(response);
      });
    });
    return promise;
  };

  const getLocation = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Example App',
          message: 'Example App access to your location ',
        },
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('You can use the location');
        // Alert.alert('You can use the location');
      } else {
        console.log('location permission denied');
        // Alert.alert('Location permission denied');
      }
    } catch (err) {
      console.warn('ada error', err);
    }
  };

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
        //console.log(res);
        setProfile(res.data.data);
      })
      .catch(err => {
        Alert.alert('Error', err.response.data.message);
      });
  };

  const hours = new Date().getHours();
  const isMorningTime = hours < 12;
  const isNoonTime = hours >= 12 && hours < 18;
  const isNightTime = hours >= 18;

  const data = [
    {
      id: 1,
      image: require('../../assets/icons/note.png'),
      desc: 'Task',
    },
    {
      id: 2,
      image: require('../../assets/icons/cuti.png'),
      desc: 'Absensi',
    },
    {
      id: 3,
      image: require('../../assets/icons/information.png'),
      desc: 'Perfomance',
    },
    {
      id: 4,
      image: require('../../assets/icons/profile.png'),
      desc: 'Profile',
    },
  ];

  const renderItem = ({item, index}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          // navigation.navigate('Checkin');
          if (item.desc == 'Profile') {
            navigation.navigate('Profile');
          } else if (item.desc == 'Absensi') {
            navigation.navigate('Checkin');
          } else if (item.desc == 'Task') {
            navigation.navigate('Tugas');
          } else {
            navigation.navigate('Performance');
          }
        }}
        style={{
          backgroundColor: colors.white,
          marginHorizontal: 8,
          width: Dimensions.get('screen').width * 0.27,
          borderRadius: 8,
          elevation: 4,
          marginVertical: 4,
        }}>
        <View
          style={{
            paddingHorizontal: 15,
            marginTop: 15,
            marginBottom: 10,
            alignItems: 'center',
          }}>
          <Image
            source={item.image}
            style={{width: 30, height: 30, tintColor: colors.primary}}
            resizeMode="contain"
          />
          <Text
            style={{
              color: colors.black,
              textAlign: 'center',
              fontFamily: 'Poppins-Regular',
              marginTop: 10,
              fontSize: 12,
            }}>
            {item.desc}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerWrapper}>
        <View style={styles.wrapperContent}>
          <View style={styles.content1}>
            <View>
              <Image
                source={
                  profile?.image == null
                    ? require('../../assets/images/profile.png')
                    : {uri: profile?.image}
                }
                style={
                  profile?.image == null
                    ? styles.img
                    : {borderRadius: 60, width: 60, height: 60}
                }
              />
            </View>
            <View style={styles.descContent1}>
              <Text style={styles.descTitle}>
                {isMorningTime && 'Selamat Pagi'}
                {isNoonTime && 'Selamat Siang'}
                {isNightTime && 'Selamat Malam'}
              </Text>
              <Text style={styles.descTitle} numberOfLines={2}>
                {fullName ?? '-'} - {id ?? '-'}
              </Text>
            </View>
          </View>

          {/* <View style={styles.content2}>
            <TouchableOpacity>
              <Image
                source={require('../../assets/icons/message.png')}
                style={styles.img1}
                resizeMode="contain"
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <Image
                source={require('../../assets/icons/notif.png')}
                style={styles.img2}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View> */}
        </View>

        {profile?.status == null ? null : (
          <TouchableOpacity style={styles.contentStatus}>
            <View style={styles.wrapperStatus}>
              <View style={styles.wrapperText}>
                <Text style={styles.textContent}>{profile?.status}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{marginTop: 20, alignItems: 'center'}}>
          <FlatList data={data} renderItem={renderItem} numColumns={3} />
        </View>

        <View style={{height: 30}} />
      </ScrollView>
    </View>
  );
};

export default BerandaScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  headerWrapper: {
    backgroundColor: colors.primary,
    height: Dimensions.get('screen').height * 0.25,
    elevation: 8,
    borderBottomStartRadius: 20,
    borderBottomEndRadius: 20,
  },
  wrapperContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    marginTop: 35,
  },
  content1: {
    flexDirection: 'row',
  },
  content2: {
    flexDirection: 'row',
    marginTop: 15,
  },
  descContent1: {
    flexDirection: 'column',
    marginLeft: 15,
    marginTop: 4,
  },
  img: {
    width: 60,
    height: 60,
  },
  img1: {
    width: 25,
    height: 25,
    marginRight: 15,
  },
  img2: {
    width: 25,
    height: 25,
  },
  descTitle: {
    color: colors.white,
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
  },
  descTitle1: {
    color: colors.white,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
  },
  contentStatus: {
    alignItems: 'center',
    marginTop: Dimensions.get('screen').height * 0.03,
  },
  wrapperStatus: {
    backgroundColor: colors.green,
    borderRadius: 45,
    width: Dimensions.get('screen').width * 0.3,
  },
  wrapperText: {
    marginTop: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  textContent: {
    color: colors.white,
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    marginTop: 2,
  },
  contentStatus1: {
    alignItems: 'center',
    marginTop: Dimensions.get('screen').height * 0.03,
  },
  wrapperStatus1: {
    backgroundColor: colors.gray10,
    borderRadius: 45,
    width: Dimensions.get('screen').width * 0.3,
  },
  wrapperText1: {
    marginTop: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  textContent1: {
    color: colors.white,
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    marginTop: 2,
  },
  status: {
    alignItems: 'center',
    marginTop: 25,
  },
  statusBg: {
    backgroundColor: colors.primary,
    width: Dimensions.get('screen').width * 0.9,
    height: 48,
    borderRadius: 10,
  },
});
