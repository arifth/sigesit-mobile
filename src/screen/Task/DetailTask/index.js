import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Modal,
  StyleSheet,
  FlatList,
} from 'react-native';
import colors from '../../../styles/colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {connect, useSelector, useDispatch} from 'react-redux';
import {startTaskAction} from '../../../store/actions/teknisi/task';
import moment from 'moment';
import Icons from 'react-native-vector-icons/AntDesign';
import LoadingComp from '../../../component/LoadingComp';
import io from 'socket.io-client';
import {connectToSocket} from '../../../store/actions/socket';
import Geolocation from 'react-native-geolocation-service';
import Geocoder from 'react-native-geocoding';
import axios from 'axios';
import {APP_ENV} from '@env';
import {RFValue} from 'react-native-responsive-fontsize';


const DetailTaskScreen = ({navigation, route, startTaskAction}) => {
  console.log(route, 'route');
  const [token, setToken] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [bannerTask, setBannerTask] = useState('');
  let mapRefCurrent = useRef(null);
  const loading = useSelector(state => state.dataTask.loading);
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [profile, setProfile] = useState('');
  const socket = useSelector(state => state.socket);
  console.log(socket);
  // const dispatch = useDispatch();

  useEffect(() => {
    // get data login
    async function getDataLogin() {
      try {
        const token = await AsyncStorage.getItem('user_token');
        setToken(token);
        getUser(token);
      } catch (e) {
        ////console.log(e)
      }
    }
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
  }, []);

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
        // Alert.alert('Error', err.response.data.message);
        console.log(err);
      });
  };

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

  const handleStarTask = () => {
    if (route.params.status.status === 'Open') {
      let dataTask = {
        startTime: moment().format('YYYY-MM-DD HH:mm:ss Z'),
      };
      startTaskAction(token, route.params.id, dataTask, navigation);
    } else if (
      route.params.status.status === 'In Progress' &&
      route.params.checkOutTime === null &&
      route.params.checkInTime === null &&
      route.params.reportDesc === null
    ) {
      navigation.navigate('MapsAbsen', route.params);
    } else if (
      route.params.status.status === 'In Progress' &&
      route.params.checkOutTime === null &&
      route.params.reportDesc === null
    ) {
      navigation.navigate('SendAbsen', route.params);
    } else if (
      route.params.status.status === 'In Progress' &&
      route.params.checkOutTime === null
    ) {
      navigation.navigate('AbsenCheckout', route.params);
    }
  };

  const renderItem = ({item, index}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          setBannerTask(item?.image);
          console.log(item.image);
          setModalVisible(true);
        }}>
        <Image
          source={{uri: item?.image}}
          style={{width: 150, height: 150, marginHorizontal: 5}}
          resizeMode="contain"
        />
      </TouchableOpacity>
    );
  };

  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      <LoadingComp loading={loading} />
      {/* header */}
      {/* <View style={{backgroundColor: colors.primary, height: 80, elevation: 9}}>
        <View
          style={{
            alignItems: 'center',
            marginTop: 12,
            flexDirection: 'column',
          }}>
          <Text
            style={{
              color: colors.white,
              fontFamily: 'Poppins-Regular',
              fontSize: 14,
            }}>
            {route?.params?.customer?.fullName}
          </Text>
          <Text
            style={{
              color: colors.white,
              fontFamily: 'Poppins-Regular',
              fontSize: 14,
            }}>
            {route?.params?.customer?.phone === null ? "-" : route?.params?.customer?.phone}
          </Text>
          <Text
            style={{
              color: colors.white,
              fontFamily: 'Poppins-Regular',
              fontSize: 14,
            }}>
            {route?.params?.customer?.userId}
          </Text>
        </View>
      </View> */}

      {/* <ScrollView showsVerticalScrollIndicator={false}> */}

      {/* <View style={{alignItems: 'center', marginTop: 25}}>
          <Text
            style={{
              color: colors.black,
              fontFamily: 'Poppins-SemiBold',
              fontSize: 18,
            }}>
            Perbaikan Mesin Fotokopi
          </Text>
        </View> */}
      {/* <View style={{paddingHorizontal: 15, marginTop: 25}}>
        <Text
            style={{
              color: colors.black,
              fontFamily: 'Poppins-SemiBold',
              fontSize: 14,
            }}>
            Keterangan
          </Text>
          <Text
            style={{
              color: colors.black,
              fontFamily: 'Poppins-Regular',
              fontSize: 14,
              marginTop: 8,
              textAlign: 'justify',
            }}>
            {route?.params?.problemDesc}
          </Text>

          <Text
            style={{
              color: colors.black,
              fontFamily: 'Poppins-SemiBold',
              fontSize: 14,
              marginTop:10
            }}>
            Keterangan
          </Text>
          <Text
            style={{
              color: colors.black,
              fontFamily: 'Poppins-Regular',
              fontSize: 14,
              marginTop: 8,
              textAlign: 'justify',
            }}>
            {route?.params?.problemDesc}
          </Text>
        </View> */}

      {/* {route.params.status?.status == 'Resolved' ? (
          <View style={{alignItems: 'center', marginTop: 20}}>
            <FlatList
              data={route.params.image}
              renderItem={renderItem}
              horizontal={true}
            />
          </View>
        ) : null} */}
      {/* </ScrollView> */}

      <View style={{alignItems: 'center', marginTop: 25}}>
        <View
          style={{
            backgroundColor: colors.white,
            elevation: 3,
            width: Dimensions.get('screen').width * 0.9,
            borderRadius: 10,
          }}>
          <View
            style={{paddingHorizontal: 10, marginTop: 15, marginBottom: 15}}>
            <Text
              style={{
                color: colors.black,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(14),
              }}>
              Detail Customer
            </Text>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 10,
              }}>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                Nama Customer
              </Text>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                {route?.params?.customer?.fullName}
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 5,
              }}>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                Email
              </Text>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                {route?.params?.customer?.email}
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 5,
              }}>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                Telepon
              </Text>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                {route?.params?.customer?.phone}
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 5,
              }}>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                Alamat
              </Text>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                {route?.params?.customer?.address}
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 5,
              }}>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                Pembuatan Tugas
              </Text>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                {moment(route?.params?.requestTime).format('DD-MMM-YYYY hh:ss')}
                {/* assignTime */}
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 5,
              }}>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                Penugasan Teknisi
              </Text>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                {moment(route?.params?.assignTime).format('DD-MMM-YYYY hh:ss')}
                {/* assignTime */}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={{alignItems: 'center', marginTop: 25}}>
        <View
          style={{
            backgroundColor: colors.white,
            elevation: 3,
            width: Dimensions.get('screen').width * 0.9,
            borderRadius: 10,
          }}>
          <View
            style={{paddingHorizontal: 10, marginTop: 15, marginBottom: 15}}>
            <Text
              style={{
                color: colors.black,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(14),
              }}>
              Detail Kerusakan
            </Text>

            <View
              style={{
                flexDirection: 'column',
                // justifyContent: 'space-between',
                marginTop: 10,
              }}>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-SemiBold',
                  fontSize: RFValue(12),
                }}>
                Keterangan
              </Text>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                {route?.params?.problemDesc}
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'column',
                // justifyContent: 'space-between',
                marginTop: 5,
              }}>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                Foto Kerusakan
              </Text>
              <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
                {route.params.image
                  .filter(val => val.type == "requestImage")
                  .map(img => {
                    return (
                      <TouchableOpacity
                        onPress={() => {
                          setBannerTask(img?.image);
                          console.log(img.image);
                          setModalVisible(true);
                        }}>
                        <Image
                          source={{uri: img?.image}}
                          style={{width: 120, height: 120, marginHorizontal: 5}}
                          resizeMode="contain"
                        />
                      </TouchableOpacity>
                    );
                    // return console.log(img,'image');
                  })}
              </ScrollView>
            </View>
          </View>
        </View>
      </View>

      {route.params.status?.status === 'Resolved' ? null : (
        <View style={{position: 'absolute', bottom: 25, alignSelf: 'center'}}>
          <TouchableOpacity
            onPress={() => {
              handleStarTask();
            }}
            style={{
              backgroundColor: colors.primary,
              width: Dimensions.get('screen').width * 0.5,
              height: 48,
              borderRadius: 10,
            }}>
            <View style={{alignItems: 'center', marginTop: 15}}>
              <View style={{flexDirection: 'row'}}>
                <Text
                  style={{
                    color: colors.white,
                    fontFamily: 'Poppins-Regular',
                    fontSize: 13,
                  }}>
                  Start Task
                </Text>
                <Image
                  source={require('../../../assets/icons/arrow-right.png')}
                  style={{width: 20, height: 20, marginLeft: 8}}
                />
              </View>
            </View>
          </TouchableOpacity>
        </View>
      )}

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}>
        <View style={styles.modalView}>
          <Image source={{uri: bannerTask}} style={styles.imgBanner} />
          <TouchableOpacity
            onPress={() => setModalVisible(false)}
            style={{
              position: 'absolute',
              alignSelf: 'flex-end',
              elevation: 7,
            }}>
            <Icons name="closecircle" size={32} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

const mapStateToProps = state => {
  return state.dataTask;
};

const mapDispatchToProps = {
  startTaskAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(DetailTaskScreen);

const styles = StyleSheet.create({
  // modal
  centeredView: {
    justifyContent: 'center',
    // alignItems: "center",
  },
  modalView: {
    margin: 32,
    marginTop: 100,
    // backgroundColor: "white",
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 8,
    alignItems: 'center',
    height: Dimensions.get('window').height - 150,
  },
  imgBanner: {
    height: '100%',
    width: '100%',
    borderRadius: 20,
  },
});
