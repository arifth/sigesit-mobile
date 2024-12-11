import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  RefreshControl,
  Dimensions,
  ScrollView,
} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import colors from '../../../styles/colors';
import Icons from 'react-native-vector-icons/Feather';
import {profileAction} from '../../../store/actions/customer/profile';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {connect, useSelector} from 'react-redux';
import {logoutAction} from '../../../store/actions/customer/auth';
import {useIsFocused} from '@react-navigation/native';
import {useAppDispatch} from '../../../store';
import {logout} from '../../../store/useCase/auth/auth';

const ProfileScreens = ({navigation, profileAction, logoutAction}) => {
  const [token, setToken] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const profile = useSelector(state => state.dataProfile.profile);
  const wait = timeout => {
    return new Promise(resolve => setTimeout(resolve, timeout));
  };
  const isFocused = useIsFocused();

  const onRefresh = useCallback(token => {
    setRefreshing(true);
    wait(2000).then(() => {
      getUser(token);
      setRefreshing(false);
    });
  }, []);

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
        ////console.log(e)
      }
    }
    getDataLogin();
  }, [isFocused]);

  // user
  const getUser = token => {
    profileAction(token);
  };

  const dispatch = useAppDispatch();

  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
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
            backgroundColor: colors.primary,
            height: Dimensions.get('screen').height * 0.3,
          }}>
          <View
            style={{
              flexDirection: 'row',
              paddingHorizontal: 15,
              marginTop: 15,
            }}>
            <TouchableOpacity
              onPress={() => {
                navigation.goBack();
              }}>
              <Icons name="arrow-left" size={22} color={colors.white} />
            </TouchableOpacity>
            <Text
              style={{
                color: colors.white,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(16),
                textAlign: 'center',
                marginLeft: 15,
              }}>
              Profile
            </Text>
          </View>
          <View
            style={{
              alignItems: 'center',
              marginTop: Dimensions.get('screen').height * 0.03,
            }}>
            <Image
              source={
                profile?.image == null
                  ? require('../../../assets/images/profile.png')
                  : {uri: profile?.image}
              }
              style={{width: 90, height: 90, marginTop: 15}}
              borderRadius={profile?.image == null ? null : 80}
            />

            <Text
              style={{
                color: colors.white,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(14),
                marginTop: 15,
                textAlign: 'center',
              }}>
              {profile?.fullName} - {profile?.userId}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => {
            navigation.navigate('EditProfile');
          }}
          style={{paddingHorizontal: 15, marginTop: 25}}>
          <View style={{flexDirection: 'row'}}>
            <Icons name="edit" size={22} color={colors.primary} />
            <Text
              style={{
                color: colors.black,
                marginLeft: 15,
                marginTop: 2,
                fontFamily: 'Poppins-Regular',
                fontSize: RFValue(14),
              }}>
              Edit Profile
            </Text>
          </View>

          <View
            style={{
              borderBottomWidth: 1,
              marginTop: 20,
              borderBottomColor: colors.container3,
            }}
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            dispatch(logout());
          }}
          style={{paddingHorizontal: 15, marginTop: 25}}>
          <View style={{flexDirection: 'row'}}>
            <Icons name="log-out" size={22} color={colors.primary} />
            <Text
              style={{
                color: colors.black,
                marginLeft: 15,
                marginTop: 2,
                fontFamily: 'Poppins-Regular',
                fontSize: RFValue(14),
              }}>
              Logout
            </Text>
          </View>

          <View
            style={{
              borderBottomWidth: 1,
              marginTop: 15,
              borderBottomColor: colors.container3,
            }}
          />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default ProfileScreens;
