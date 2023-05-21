import React, {useState, useEffect, useCallback} from 'react';
import {View, Text, Dimensions} from 'react-native';
import colors from '../../../styles/colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {connect, useSelector} from 'react-redux';
import {profileAction} from '../../../store/actions/customer/profile';
import QRCode from 'react-native-qrcode-svg';

const barcodeScreen = ({navigation, profileAction}) => {
  const [token, setToken] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const profile = useSelector(state => state.dataProfile.profile);
  console.log(profile, 'profile');
  const wait = timeout => {
    return new Promise(resolve => setTimeout(resolve, timeout));
  };

  useEffect(() => {
    // get data login
    async function getDataLogin() {
      try {
        const token = await AsyncStorage.getItem('user_token');
        const role = await AsyncStorage.getItem('role');
        setToken(token);
        profileAction(token);
      } catch (e) {
        ////console.log(e)
      }
    }
    getDataLogin();
  }, []);
  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      <View
        style={{
          alignItems: 'center',
          marginTop: Dimensions.get('screen').height * 0.2,
        }}>
        <QRCode
          value={profile?.userId}
          // logo={{uri: base64Logo}}
          size={180}
          logoBackgroundColor="transparent"
        />
      </View>
    </View>
  );
};

const mapStateToProps = state => {
  return state.dataProfile;
};

const mapDispatchToProps = {
  profileAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(barcodeScreen);
