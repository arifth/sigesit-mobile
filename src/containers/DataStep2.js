import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  FlatList,
  StyleSheet,
  PermissionsAndroid,
} from 'react-native';
import colors from '../styles/colors';
import axios from 'axios';
import {APP_ENV} from '@env';
import {Modalize} from 'react-native-modalize';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icons from 'react-native-vector-icons/Feather';
import FormInputPrimaryComp from '../component/FormInputComp';
import LoadingComp from '../component/LoadingComp';
import Geolocation from '@react-native-community/geolocation';
import Geocoder from 'react-native-geocoding';
import Permissions from 'react-native-permissions';
import {RFValue} from 'react-native-responsive-fontsize';
import {connect, useSelector} from 'react-redux';
import {categoryAction} from '../store/actions/customer/category';
import {registerAction} from '../store/actions/customer/auth';

const DataStep2 = ({
  currenBack,
  navigation,
  registerAction,
  categoryAction,
}) => {
  // modalize category
  const modalizeRef = useRef(null);
  // category
  const [selectCategoryID, setSelectCategoryID] = useState('');
  const [selectCategoryName, setSelectCategoryName] = useState('');
  const [category, setCategory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [areaID, setAreaID] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [state, setState] = useState({
    markerDescription: '',
  });
  let mapRef = useRef(null);
  const categorys = useSelector(state => state.dataCategory.category);
  console.log(categorys);
  useEffect(() => {
    async function getDataRegis() {
      try {
        const fullname = await AsyncStorage.getItem('fullname');
        const email = await AsyncStorage.getItem('email');
        const areaID = await AsyncStorage.getItem('areaId');
        const address = await AsyncStorage.getItem('address');
        // set data
        setFullname(fullname);
        setEmail(email);
        setAreaID(areaID);
        setAddress(address);
      } catch (error) {
        console.log(error);
      }
    }
    getLocation();
    handleUserLocation();
    getDataRegis();
    getCategory();
  }, []);

  const getLocation = async () => {
    try {
      const granted = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Izinkan Untuk Akses Lokasi',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      ).then(res => {
        console.log('locatin', res);
        // setCheckLocation(res);
      });
      return granted;
    } catch (e) {
      console.log('permission error', e.response);
    }
  };

  const handleUserLocation = async () => {
    const check = await Permissions.check('location').catch(err => {
      console.error(err);

      throw err;
    });

    if (check === 'undetermined') {
      const request = await Permissions.request('location').catch(err => {
        console.error(err);
        throw err;
      });
    }

    try {
      Geolocation.getCurrentPosition(
        async position => {
          const region = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            latitudeDelta: 0.0092,
            longitudeDelta: 0.0081,
          };
          setLongitude(region.longitude);
          setLatitude(region.latitude);
          Geocoder.init('AIzaSyAZczYCZRhZaO5n6CvabgPjDaxSqjMUD30');
          Geocoder.from({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          })
            .then(addressJson => {
              console.log('location_', addressJson);
              const _location = addressJson.results[0].formatted_address;
              setState({
                markerDescription: _location,
              });
            })
            .catch(error => console.log('err geo', error));
          setTimeout(() => {
            // this.map.animateToRegion(region);
            mapRef.current?.animateToRegion(region);
          }, 10);
        },
        error => {
          console.log(error, 'error nih guys');
        },
        {enableHighAccuracy: false, timeout: 3000, maximumAge: 1000},
      );
    } catch (error) {
      console.log(error, 'gagal berubah');
    }
  };

  const getCategory = () => {
    // console.log(dataLogin)
    categoryAction();
  };

  const register = () => {
    let data = {
      fullName: fullname,
      email: email,
      password: password,
      address: address,
      categoryId: selectCategoryID,
      areaId: parseInt(areaID),
      location: {
        latitude: latitude,
        longitude: longitude,
      },
    };
    registerAction(data, navigation);
  };

  const renderItem = ({item, index}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          setSelectCategoryName(item.category);
          setSelectCategoryID(item.id);
          modalizeRef?.current?.close();
        }}
        style={{marginVertical: 8}}>
        <Text
          style={{
            color: colors.black,
            fontFamily: 'Poppins-Regular',
            fontSize: 14,
          }}>
          {item.category}
        </Text>

        <View
          style={{
            borderBottomWidth: 1,
            marginTop: 10,
            borderBottomColor: colors.gray4,
          }}
        />
      </TouchableOpacity>
    );
  };

  return (
    <View style={{flex: 1, backgroundColor: colors.white, paddingBottom: 130}}>
      <LoadingComp loading={loading} />
      <View style={{marginTop: 25}}>
        <FormInputPrimaryComp
          title={'Password'}
          secureTextEntry={true}
          onChangeText={val => {
            setPassword(val);
          }}
          value={password}
          placeholder={'Masukan password anda'}
        />
      </View>

      <View style={{}}>
        <FormInputPrimaryComp
          title={'Confirm Password'}
          secureTextEntry={true}
          placeholder={'Masukan confirm password'}
        />
      </View>

      <View style={{paddingHorizontal: 15, marginTop: 15}}>
        <Text
          style={{
            color: colors.black,
            fontFamily: 'Poppins-Regular',
            fontSize: 14,
          }}>
          Category
        </Text>
      </View>
      <TouchableOpacity
        onPress={() => {
          modalizeRef.current?.open();
        }}
        style={{alignItems: 'center', marginTop: 8}}>
        <View
          style={{
            borderWidth: 1,
            width: Dimensions.get('screen').width * 0.9,
            height: 48,
            borderRadius: 10,
          }}>
          <View style={{paddingHorizontal: 15, marginTop: 14}}>
            <Text
              style={{
                color: colors.black,
                fontFamily: 'Poppins-Regular',
                fontSize: 14,
              }}>
              {selectCategoryName == ''
                ? ' Pilih category anda'
                : selectCategoryName}
            </Text>
          </View>
        </View>
      </TouchableOpacity>

      <View style={{paddingHorizontal: 15, marginTop: 15}}>
        <Text
          style={{
            color: colors.black,
            fontFamily: 'Poppins-Regular',
            fontSize: 14,
          }}>
          Lokasi Anda
        </Text>
      </View>
      <TouchableOpacity
        disabled={true}
        style={{alignItems: 'center', marginTop: 8}}>
        <View
          style={{
            borderWidth: 1,
            width: Dimensions.get('screen').width * 0.9,
            height: 70,
            borderRadius: 10,
          }}>
          <View style={{paddingHorizontal: 15, marginTop: 10}}>
            <Text
              style={{
                color: colors.black,
                fontFamily: 'Poppins-Regular',
                fontSize: RFValue(12),
              }}>
              {state.markerDescription}
            </Text>
          </View>
        </View>
      </TouchableOpacity>

      <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
        <View
          style={{
            paddingHorizontal: 15,
            marginTop: 25,
          }}>
          <TouchableOpacity
            style={{
              width: 100,
              height: 42,
              backgroundColor: colors.primary,
              borderRadius: 10,
              alignSelf: 'flex-end',
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={currenBack}>
            <Text
              style={{
                fontSize: 12,
                fontWeight: '500',
                lineHeight: 18,
                color: colors.white,
              }}>
              Kembali
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            paddingHorizontal: 15,
            marginTop: 25,
          }}>
          <TouchableOpacity
            style={{
              width: 100,
              height: 42,
              backgroundColor: colors.primary,
              borderRadius: 10,
              alignSelf: 'flex-end',
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={() => {
              register();
            }}>
            <Text
              style={{
                fontSize: 12,
                fontWeight: '500',
                lineHeight: 18,
                color: colors.white,
              }}>
              Lanjut
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <Modalize
        ref={modalizeRef}
        modalHeight={500}
        modalStyle={{backgroundColor: colors.white}}
        handlePosition={'inside'}
        HeaderComponent={() => {
          return (
            <View style={{paddingHorizontal: 15, marginTop: 28}}>
              <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <Text
                  style={{
                    color: colors.black,
                    fontFamily: 'Poppins-SemiBold',
                    fontSize: 14,
                  }}>
                  Pilih Category
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    modalizeRef.current?.close();
                  }}>
                  <Icons name="x" size={20} color={colors.black} />
                </TouchableOpacity>
              </View>
            </View>
          );
        }}>
        <View style={{paddingHorizontal: 15, marginTop: 15}}>
          <FlatList data={categorys} renderItem={renderItem} />
        </View>
      </Modalize>
    </View>
  );
};

const mapStateToProps = state => {
  return {
    category: state.dataCategory,
    register: state.dataAuth.register,
  };
};

const mapDispatchToProps = {
  categoryAction,
  registerAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(DataStep2);
