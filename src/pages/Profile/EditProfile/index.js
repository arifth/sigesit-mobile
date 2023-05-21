import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  FlatList,
  ScrollView,
  Alert,
} from 'react-native';
import colors from '../../../styles/colors';
import Icon from 'react-native-vector-icons/Feather';
import axios from 'axios';
import {APP_ENV} from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Modalize} from 'react-native-modalize';
import FormInputPrimaryComp from '../../../component/FormInputComp';
import ButtonPrimaryComp from '../../../component/ButtonPrimaryComp';
import LoadingComp from '../../../component/LoadingComp';
import {launchImageLibrary} from 'react-native-image-picker';

const EditProfileTeknisiScreen = ({navigation}) => {
  // modalize area
  const modalizeRef = useRef(null);
  const modalizeRefCategory = useRef(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fullname, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [file, setFile] = useState('');
  const [area, setArea] = useState([]);
  const [latiude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [selectAreaID, setSelectAreaID] = useState('');
  const [category, setCategory] = useState([]);
  // category
  const [selectCategoryID, setSelectCategoryID] = useState('');
  const [selectCategoryName, setSelectCategoryName] = useState('');
  const [selectAreaName, setSelectAreaName] = useState('');

  useEffect(() => {
    async function getDataLogin() {
      try {
        const token = await AsyncStorage.getItem('user_token');
        getUser(token);
        // getArea();
        // getCategory();
        setToken(token);
      } catch (e) {
        ////console.log(e)
      }
    }
    getDataLogin();
  }, []);

  // user
  const getUser = token => {
    axios
      .get(`${APP_ENV}/v1/user`, {
        headers: {
          Authorization: 'Bearer ' + token,
          Accept: 'application/json',
        },
      })
      .then(res => {
        console.log(res.data.data);
        setFullName(res?.data?.data?.fullName);
        setEmail(res?.data?.data?.email);
        setAddress(res?.data?.data?.address);
        setSelectAreaID(res?.data?.data?.area?.id);
        setSelectCategoryID(res?.data?.data?.categoryId);
        setSelectAreaName(res?.data?.data?.area?.name);
        setFile(res?.data?.data?.image);
        setLatitude(res?.data?.data?.area?.lat);
        setLongitude(res?.data?.data?.area?.lng);
      })
      .catch(err => {
        Alert.alert(err.response.data.message, 'error');
      });
  };

  const chooseFile = () => {
    let options = {
      mediaType: 'photo',
      maxWidth: 300,
      maxHeight: 550,
      quality: 1,
    };
    launchImageLibrary(options, response => {
      //('Response = ', response);
      console.log(response);
      if (response.didCancel) {
        //('User cancelled camera picker');
        return;
      } else if (response.errorCode == 'camera_unavailable') {
        alert('Camera not available on device');
        return;
      } else if (response.errorCode == 'permission') {
        alert('Permission not satisfied');
        return;
      } else if (response.errorCode == 'others') {
        alert(response.errorMessage);
        return;
      }
      setFile(response.assets[0]?.uri);
    });
  };

  const updateProfile = () => {
    setLoading(true);
    const formBody = new FormData();

    formBody.append('fullName', fullname);
    formBody.append('email', email);
    formBody.append('address', address);
    formBody.append('areaId', selectAreaID);
    formBody.append('categoryId', selectCategoryID);
    formBody.append('latitude', latiude);
    formBody.append('longitude', longitude);
    formBody.append('profilPict', {
      uri: file,
      name: 'image.jpg',
      type: 'image/jpg',
    });
    axios
      .post(`${APP_ENV}/v1/user`, formBody, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
          'Content-Type': 'multipart/form-data',
        },
      })
      .then(res => {
        setLoading(false);
        navigation.goBack();
      })
      .catch(err => {
        console.log(err.response);
        setLoading(false);
        Alert.alert('Peringatan', err.response.data.message);
      });
  };

  const renderItem = ({item, index}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          setSelectAreaName(item.name);
          setSelectAreaID(item.id);
          modalizeRef?.current?.close();
        }}
        style={{marginVertical: 8}}>
        <Text
          style={{
            color: colors.black,
            fontFamily: 'Poppins-Regular',
            fontSize: 14,
          }}>
          {item.name}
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
    <View style={{flex: 1, backgroundColor: colors.white}}>
      <LoadingComp loading={loading} />
      <ScrollView>
        <View
          style={{
            alignItems: 'center',
            marginTop: Dimensions.get('screen').height * 0.06,
          }}>
          <View>
            {file == null ? (
              <Image
                source={require('../../../assets/icons/default.png')}
                style={{width: 120, height: 120}}
              />
            ) : (
              <Image
                source={
                  file == null
                    ? require('../../../assets/icons/default.png')
                    : {uri: file}
                }
                style={{width: 110, height: 110}}
                borderRadius={110}
              />
            )}

            <TouchableOpacity
              onPress={() => {
                chooseFile();
              }}
              style={{alignItems: 'flex-end', bottom: 35, marginRight: 8}}>
              <Icon name="camera" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        <View>
          <FormInputPrimaryComp
            title={'Nama Lengkap'}
            placeholder={'Masukan nama lengkap anda'}
            value={fullname}
            onChangeText={val => {
              setFullName(val);
            }}
          />
        </View>

        <View>
          <FormInputPrimaryComp
            title={'Email'}
            placeholder={'Masukan email anda'}
            value={email}
            onChangeText={val => {
              setEmail(val);
            }}
          />
        </View>

        <View>
          <FormInputPrimaryComp
            title={'Address'}
            placeholder={'Masukan address anda'}
            value={address}
            onChangeText={val => {
              setAddress(val);
            }}
          />
        </View>

        <View style={{paddingHorizontal: 15, marginTop: 10}}>
          <Text
            style={{
              color: colors.black,
              fontFamily: 'Poppins-Regular',
              fontSize: 14,
            }}>
            Area
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => {
            modalizeRef.current.open();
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
                {selectAreaName == '' ? 'Pilih area anda' : selectAreaName}
              </Text>
            </View>
          </View>
        </TouchableOpacity>

        <View style={{height: 50}} />
      </ScrollView>

      <ButtonPrimaryComp
        onPress={() => {
          updateProfile();
        }}
        title={'Simpan Perubahan'}
      />

      <Modalize
        ref={modalizeRef}
        modalHeight={300}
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
                  Pilih Area
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    modalizeRef.current?.close();
                  }}>
                  <Icon name="x" size={20} color={colors.black} />
                </TouchableOpacity>
              </View>
            </View>
          );
        }}>
        <View style={{paddingHorizontal: 15, marginTop: 15}}>
          <FlatList data={area} renderItem={renderItem} />
        </View>
      </Modalize>
    </View>
  );
};

export default EditProfileTeknisiScreen;
