import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  StyleSheet,
  Linking,
  Image,
  Alert,
  PermissionsAndroid,
  Modal,
  ScrollView,
  ToastAndroid,
} from 'react-native';
import colors from '../../../styles/colors';
import Icons from 'react-native-vector-icons/Feather';
import MapViewDirections from 'react-native-maps-directions';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import moment from 'moment';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {connect, useSelector,useDispatch} from 'react-redux';
import {checkinTaskAction} from '../../../store/actions/teknisi/task';
import {RFValue} from 'react-native-responsive-fontsize';
import FormInputPrimaryComp from '../../../component/FormInputComp';
import Geolocation from 'react-native-geolocation-service';
import Geocoder from 'react-native-geocoding';
import Permissions from 'react-native-permissions';
import LoadingComp from '../../../component/LoadingComp';
import QRCodeScanner from 'react-native-qrcode-scanner';
import io from 'socket.io-client';
import { connectToSocket } from '../../../store/actions/socket';

const MapsScreen = ({navigation, route, checkinTaskAction}) => {
  console.log(route);
  let mapRef = useRef(null);
  const mapRefCurrent = useRef(null);
  const [token, setToken] = useState(null);
  const [startCounter, setStartCounter] = useState('');
  const [loading, setLoading] = useState(false);
  const [latitude, setLatitude] = useState(0);
  const [longitude, setLongitude] = useState(0);
  const loadings = useSelector(state => state.dataTask.loading);
  // state modal change number
  const [modalVisible, setModalVisible] = useState(false);
  const [customerID, setCustomerID] = useState('');
  const [state, setState] = useState({
    markerPosition: {
      latitude: route?.params?.technician.lat,
      longitude: route?.params?.technician.lng,
      latitudeDelta: 0.04,
      longitudeDelta: 0.05,
    },
  });
  const dispatch = useDispatch();
  let socket;

  useEffect(() => {
    // get data login
    async function getDataLogin() {
      try {
        const token = await AsyncStorage.getItem('user_token');
        setToken(token);
      } catch (e) {
        console.log(e);
      }
    }
    socket = io('https://sigesit.asidikrdn.my.id/live-tracking/v1', {
      path: '/live-tracking/v1',
    });
    dispatch(connectToSocket(socket));
    getDataLogin();
    getLocation();
    handleUserLocation();
    setState({
      markerPosition: {
        latitude: +-route?.params?.technician.lat,
        longitude: +route?.params?.technician.lng,
      },
    });
    return () => {
      if (socket) socket.disconnect();
    };
  }, []);
  // on succsess
  const onSuccess = e => {
    setCustomerID(e.data);
    setModalVisible(false);
  };


  const GOOGLE_MAPS_APIKEY = 'AIzaSyAZczYCZRhZaO5n6CvabgPjDaxSqjMUD30';
  const coordinates = [
    {
      latitude: Number(route?.params?.technician?.lat),
      longitude: Number(route?.params?.technician?.lng),
    },
    {
      latitude: Number(route?.params?.customer?.lat),
      longitude: Number(route?.params?.customer?.lng),
    },
  ];

  const handleCheckinOnCustomer = () => {
    let dataCheckinOnCustomer = {
      checkInTime: moment().format('YYYY-MM-DD HH:mm:ss Z'),
      latitude: parseFloat(latitude)
        ? parseFloat(latitude)
        : parseFloat(-6.2027485),
      longitude: parseFloat(longitude)
        ? parseFloat(longitude)
        : parseFloat(106.3278893),
      customerRegNumber: customerID,
      startCounter: startCounter,
    };
    checkinTaskAction(
      token,
      route.params.id,
      dataCheckinOnCustomer,
      navigation,
    );
    console.log(dataCheckinOnCustomer, 'data checkin');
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
      console.warn(err);
    }
  };

  const dragMarker = async region => {
    // Alert.alert(JSON.stringify(region))
    // ToastAndroid.show(JSON.stringify(region), ToastAndroid.SHORT);
    // setMarkerPosition(markerPosition)

    try {
      // let markerPosition1 = markerPosition;
      // markerPosition1.latitude = region.latitude;
      // markerPosition1.longitude = region.longitude;
      // markerPosition1.description = region.description

      // let res = await Geocoder.geocodePosition({ latitude: region.latitude, longitude: region.longitude, description: region.description });
      // setMarkerPosition({
      //     ...markerPosition,
      //     description: res[0].formattedAddress
      // })
      let markerPosition = state.markerPosition;
      markerPosition.latitude = region.latitude;
      markerPosition.longitude = region.longitude;
      let res = await Geocoder.from({
        lat: region.latitude,
        lng: region.longitude,
      });
      console.log(res, 'res data');

      setState({
        markerPosition: markerPosition,
      });

      // //console.log(res[0].formattedAddress, 'hehehe')
    } catch (error) {
      //console.log(error, 'error nih');
    }
  };
  const handleUserLocation = async () => {
    setLoading(true);
    const check = await Permissions.check('location').catch(err => {
      console.error(err);

      throw err;
    });

    if (check === 'undetermined') {
      const request = await Permissions.request('location').catch(err => {
        console.error(err);
        throw err;
      });
      return request;
    }

    try {
      Geolocation.getCurrentPosition(
        async position => {
          const region = {
            latitude: parseFloat(position.coords.latitude),
            longitude: parseFloat(position.coords.longitude),
            latitudeDelta: 0.0092,
            longitudeDelta: 0.0081,
          };
          setLongitude(region.longitude);
          setLatitude(region.latitude);
          // setState({
          //   latitude: region.latitude,
          //   longitude: region.longitude,
          // });
          setState({markerPosition: region});

          Geocoder.init('AIzaSyAZczYCZRhZaO5n6CvabgPjDaxSqjMUD30');
          setLoading(false);
          Geocoder.from({
            latitude: parseFloat(position.coords.latitude),
            longitude: parseFloat(position.coords.longitude),
          })
            .then(addressJson => {
              console.log(addressJson, 'addre json');
              const _location = addressJson.results[0].formatted_address;
              console.log(_location);
            })
            .catch(error => console.log('err geo', error));
          setTimeout(() => {
            // this.map.animateToRegion(region);
            mapRefCurrent?.current?.animateToRegion(region);
          }, 10);
        },
        error => {
          console.log(error, 'error nih guys');
        },
        {enableHighAccuracy: true, timeout: 5000, maximumAge: 1000},
      );
    } catch (error) {
      console.log(error, 'gagal berubah');
      setLoading(false);
    }
    setLoading(false);
  };

  const openMaps = (latitude, longitude) => {
    const daddr = `${latitude},${longitude}`;
    const company = Platform.OS === 'ios' ? 'apple' : 'google';
    Linking.openURL(`http://maps.${company}.com/maps?daddr=${daddr}`);
  };

  console.log(state.markerPosition.latitude, 'latitude');
  console.log(state.markerPosition.longitude, 'longitude');

  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      <LoadingComp loading={loadings} />
      <MapView
        initialRegion={{
          latitude: state.markerPosition.latitude,
          longitude: state.markerPosition.longitude,
          latitudeDelta: 0.0092,
          longitudeDelta: 0.0081,
        }}
        provider={PROVIDER_GOOGLE}
        onRegionChangeComplete={dragMarker}
        style={styles.map}
        ref={mapRefCurrent}>
        <Marker.Animated
          // ref={mapRefCurrent}
          coordinate={state.markerPosition}
          title={'Teknisi'}>
          <Icons
            name="map-pin"
            style={{
              width: 26,
              height: 26,
              position: 'absolute',
              top: '40%',
              left: '45%',
            }}
            color={colors.primary}
          />
        </Marker.Animated>
        <Marker.Animated
          // ref={mapRefCurrent}
          coordinate={coordinates[1]}
          title={'Customer'}>
          <Icons
            name="map-pin"
            style={{
              width: 26,
              height: 26,
              position: 'absolute',
              top: '40%',
              left: '45%',
            }}
            color={colors.primary}
          />
        </Marker.Animated>
        {coordinates.length >= 2 && (
          <MapViewDirections
            origin={state.markerPosition}
            waypoints={
              coordinates.length > 2 ? coordinates.slice(1, -1) : undefined
            }
            destination={coordinates[coordinates.length - 1]}
            apikey={GOOGLE_MAPS_APIKEY}
            strokeWidth={3}
            strokeColor="hotpink"
            optimizeWaypoints={true}
            onStart={params => {
              console.log(
                `Started routing between "${params.origin}" and "${params.destination}"`,
              );
            }}
            onReady={result => {
              console.log(`Distance: ${result.distance} km`);
              console.log(`Duration: ${result.duration} min.`);

              // mapRef.fitToCoordinates(result.coordinates, {
              //     edgePadding: {
              //         right: (Dimensions.get('window') / 20),
              //         bottom: (Dimensions.get('window') / 20),
              //         left: (Dimensions.get('window') / 20),
              //         top: (Dimensions.get('window') / 20),
              //     }
              // });
            }}
            onError={errorMessage => {
              // console.log('GOT AN ERROR');
            }}
          />
        )}
      </MapView>

      <TouchableOpacity
        onPress={() => {
          navigation.goBack();
        }}
        style={{paddingHorizontal: 15, marginTop: 35}}>
        <View
          style={{
            backgroundColor: colors.white,
            width: 40,
            height: 40,
            elevation: 3,
            borderRadius: 40,
          }}>
          <Icons
            name={'arrow-left'}
            size={22}
            color={colors.black}
            style={{alignItems: 'center', alignSelf: 'center', marginTop: 10}}
          />
        </View>
      </TouchableOpacity>
      <View
        style={{
          position: 'absolute',
          bottom: 0,
        }}>
        <View
          style={{
            backgroundColor: colors.white,
            width: Dimensions.get('screen').width,
            height: 250,
            shadowColor: '#000',
            shadowOffset: {
              width: 0,
              height: 2,
            },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            // borderRadius: 10,
            borderTopEndRadius: 15,
            borderTopStartRadius: 15,
            elevation: 5,
          }}>
          <View
            style={{
              paddingHorizontal: 15,
              marginTop: 20,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{flexDirection: 'row', marginTop: 2}}>
              <Image
                source={{uri: route?.params?.customer?.image}}
                style={{width: 45, height: 45, borderRadius: 45}}
              />
              <View style={{flexDirection: 'column', marginLeft: 15}}>
                <Text
                  style={{
                    color: colors.black,
                    fontFamily: 'Poppins-SemiBold',
                    fontSize: RFValue(14),
                  }}>
                  {route?.params?.customer?.fullName}
                </Text>
                <Text
                  style={{
                    color: colors.container3,
                    fontFamily: 'Poppins-Regular',
                    fontSize: 12,
                  }}>
                  {route?.params?.customer?.userId}
                </Text>
              </View>
            </View>

            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                onPress={() => {
                  Linking.openURL(
                    `whatsapp://send?text=hello ka,apakah saya terhubung dengan ${route?.params?.customer?.fullName}&phone=${route?.params?.customer?.phone}`,
                  );
                }}
                style={{
                  borderWidth: 1,
                  width: 40,
                  height: 40,
                  borderColor: colors.primary,
                  borderRadius: 40,
                  marginRight: 10,
                }}>
                <Icons
                  name="phone"
                  size={22}
                  color={colors.primary}
                  style={{
                    alignItems: 'center',
                    alignSelf: 'center',
                    marginTop: 10,
                  }}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  openMaps(
                    route.params?.customer?.lat,
                    route.params?.customer?.lng,
                  );
                }}
                style={{
                  borderWidth: 1,
                  width: 40,
                  height: 40,
                  borderColor: colors.primary,
                  borderRadius: 40,
                  marginRight: 10,
                }}>
                <Icons
                  name="map"
                  size={22}
                  color={colors.primary}
                  style={{
                    alignItems: 'center',
                    alignSelf: 'center',
                    marginTop: 10,
                  }}
                />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setModalVisible(true);
                }}
                style={{
                  borderWidth: 1,
                  width: 40,
                  height: 40,
                  borderColor: colors.primary,
                  borderRadius: 40,
                }}>
                <Icons
                  name="maximize"
                  size={22}
                  color={colors.primary}
                  style={{
                    alignItems: 'center',
                    alignSelf: 'center',
                    marginTop: 10,
                  }}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={{marginTop: 8}}>
            <FormInputPrimaryComp
              value={startCounter}
              onChangeText={value => {
                setStartCounter(value);
              }}
              title={'Start Counter'}
              placeholder={'Masukan Start Counter'}
            />
          </View>

          <View style={{alignItems: 'center'}}>
            <TouchableOpacity
              onPress={() => {
                if (startCounter == '') {
                  Alert.alert('Peringatan', 'Silakan isi start counter');
                } else {
                  handleCheckinOnCustomer();
                }
              }}
              style={{
                backgroundColor: colors.primary,
                marginTop: 15,
                width: Dimensions.get('screen').width * 0.9,
                height: 40,
                borderRadius: 10,
              }}>
              <Text
                style={{
                  textAlign: 'center',
                  marginTop: 10,
                  color: colors.white,
                  fontFamily: 'Poppins-Regular',
                }}>
                Check in
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <Modal visible={modalVisible}>
        {/* header */}
        <View style={styles.headerContainer}>
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => {
                setModalVisible(false);
              }}>
              <Icons
                name="arrow-left"
                size={23}
                color={colors.white}
                style={{marginTop: 3}}
              />
            </TouchableOpacity>
            <View>
              <Text style={styles.headerTitle}>{'Barcode'}</Text>
            </View>
          </View>
        </View>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={{height: 350, backgroundColor: 'black'}}>
            <QRCodeScanner
              reactivate={true}
              reactivateTimeout={1000}
              // flashMode={RNCamera.Constants.FlashMode.torch}
              showMarker={true}
              cameraStyle={{height: 150}}
              onRead={onSuccess}
            />
          </View>
        </ScrollView>
      </Modal>
    </View>
  );
};

const mapStateToProps = state => {
  return state.dataTask;
};

const mapDispatchToProps = {
  checkinTaskAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(MapsScreen);

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    height: 400,
    width: 400,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  headerTitle: {
    marginLeft: 15,
    color: colors.white,
    fontSize: RFValue(18),
    fontFamily: 'Poppins-Regular',
  },
  headerContainer: {
    backgroundColor: colors.primary,
    height: 60,
  },
  header: {
    paddingHorizontal: 15,
    marginTop: 15,
    flexDirection: 'row',
  },
  content: {
    paddingHorizontal: 15,
    marginTop: 25,
  },
  contentTitle: {
    color: colors.gray1,
    fontSize: RFValue(14),
    fontFamily: 'Poppins-Regular',
  },
  formContent: {
    alignItems: 'center',
    marginTop: 10,
  },
  cardFormContent: {
    borderWidth: 1,
    width: Dimensions.get('screen').width * 0.9,
    borderRadius: 10,
    borderColor: colors.gray3,
  },
  buttonContent: {
    alignItems: 'center',
    marginTop: 35,
  },
  buttonContentForm: {
    backgroundColor: colors.primary,
    width: Dimensions.get('screen').width * 0.9,
    height: 45,
    borderRadius: 10,
  },
  textButton: {
    textAlign: 'center',
    marginTop: 12,
    fontFamily: 'Poppins-Regular',
    fontSize: RFValue(14),
    color: colors.white,
  },
});
