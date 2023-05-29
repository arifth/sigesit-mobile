import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  RefreshControl,
} from 'react-native';
import colors from '../../../../styles/colors';
import Icon from 'react-native-vector-icons/Feather';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FormInputPrimaryComp from '../../../../component/FormInputComp';
import ButtonPrimaryComp from '../../../../component/ButtonPrimaryComp';
import LoadingComp from '../../../../component/LoadingComp';
import {connect, useSelector} from 'react-redux';
import {
  profileAction,
  updateProfileAction,
} from '../../../../store/actions/customer/profile';
import {launchImageLibrary} from 'react-native-image-picker';

const EditProfileScreen = ({
  navigation,
  profileAction,
  updateProfileAction,
}) => {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const wait = timeout => {
    return new Promise(resolve => setTimeout(resolve, timeout));
  };

  const onRefresh = useCallback(token => {
    setRefreshing(true);
    wait(2000).then(() => {
      profileAction(token);
      setRefreshing(false);
    });
  }, []);
  const [fullname, setFullName] = useState(
    useSelector(state => state?.dataProfile?.profile?.fullName),
  );
  const [email, setEmail] = useState(
    useSelector(state => state?.dataProfile?.profile?.email),
  );
  const [address, setAddress] = useState(
    useSelector(state => state?.dataProfile?.profile?.address),
  );
  const selectAreaID = useSelector(
    state => state?.dataProfile?.profile?.areaId,
  );
  const selectCategoryID = useSelector(
    state => state?.dataProfile?.profile?.categoryId,
  );
  const [phone, setPhone] = useState(
    useSelector(state => state?.dataProfile?.profile?.phone),
  );
  const [image, setImage] = useState(
    useSelector(state => state?.dataProfile?.profile?.image),
  );
  console.log(image,'img');
  const [latiude, setLatitude] = useState(
    useSelector(state => state?.dataProfile?.profile?.area?.lat),
  );
  const [longitude, setLongitude] = useState(
    useSelector(state => state?.dataProfile?.profile?.area?.lng),
  );

  useEffect(() => {
    async function getDataLogin() {
      try {
        const token = await AsyncStorage.getItem('user_token');
        profileAction(token);
        setToken(token);
      } catch (e) {
        ////console.log(e)
      }
    }
    getDataLogin();
  }, []);

  // handle pick image for avatar
  const pickImageAvatar = () => {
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
        // alert('Camera not available on device');
        return;
      } else if (response.errorCode == 'permission') {
        // alert('Permission not satisfied');
        return;
      } else if (response.errorCode == 'others') {
        // alert(response.errorMessage);
        return;
      }
      setImage(response.assets[0]?.uri);
    });
  };

  const updateProfile = () => {
    // setLoading(true);
    if(image == null) {
      let data = {
        fullName: fullname,
        email: email,
        phone: phone == null ? '' : phone,
        address: address,
        areaId: selectAreaID,
        categoryId: selectCategoryID,
        latiude: latiude,
        longitude: longitude,
      }
      updateProfileAction(data, token, navigation);
    } else {
      let bodyData = new FormData();
      bodyData.append('fullName', fullname);
      bodyData.append('email', email);
      bodyData.append('phone', phone == null ? '' : phone);
      bodyData.append('address', address);
      bodyData.append('areaId', selectAreaID);
      bodyData.append('categoryId', selectCategoryID);
      bodyData.append('latitude', latiude);
      bodyData.append('longitude', longitude);
      bodyData.append('profilPict', {
        uri: image,
        name: 'image.jpg',
        type: 'image/jpg',
      });
      updateProfileAction(bodyData, token, navigation);
    }
  };

  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      <LoadingComp loading={loading} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => onRefresh(token)}
          />
        }>
        <View
          style={{
            alignItems: 'center',
            marginTop: Dimensions.get('screen').height * 0.06,
          }}>
          <View>
            <Image
              source={
                image == null
                  ? require('../../../../assets/images/profile.png')
                  : {uri: image}
              }
              style={{width: 120, height: 120}}
              borderRadius={image == null ? null : 120}
            />

            <TouchableOpacity
              onPress={() => {
                pickImageAvatar();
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
            editable={false}
            value={email}
            titleRight="Ubah"
            onPress={() => {}}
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

        <View>
          <FormInputPrimaryComp
            title={'Phone'}
            placeholder={'Masukan phone anda'}
            value={phone}
            onChangeText={val => {
              setPhone(val);
            }}
            keyboardType="number-pad"
          />
        </View>

        <View style={{height: 50}} />
      </ScrollView>

      <ButtonPrimaryComp
        onPress={() => {
          updateProfile();
        }}
        title={'Simpan Perubahan'}
      />
    </View>
  );
};

const mapStateToProps = state => {
  return state.dataProfile;
};

const mapDispatchToProps = {
  profileAction,
  updateProfileAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(EditProfileScreen);
