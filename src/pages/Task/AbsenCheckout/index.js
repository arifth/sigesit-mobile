import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import colors from '../../../styles/colors';
import FormInputPrimaryComp from '../../../component/FormInputComp';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {connect, useSelector,useDispatch} from 'react-redux';
import moment from 'moment';
import {checkoutTaskAction} from '../../../store/actions/teknisi/task';
import LoadingComp from '../../../component/LoadingComp';
import { connectToSocket } from '../../../store/actions/socket';
import io from 'socket.io-client';

const AbsenCheckoutScreen = ({navigation, route, checkoutTaskAction}) => {
  const [token, setToken] = useState(null);
  const loading = useSelector(state => state.dataTask.loading);
  const dispatch = useDispatch();
  let socket;

  useEffect(() => {
    // get data login
    async function getDataLogin() {
      try {
        const token = await AsyncStorage.getItem('user_token');
        setToken(token);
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
  }, []);

  const handleCheckoutTask = () => {
    let data = new FormData();
    data.append('checkOutTime', moment().format('YYYY-MM-DD HH:mm:ss Z'));
    data.append('latitude', route?.params?.customer?.lat);
    data.append('longitude', route?.params?.customer?.lng);
    checkoutTaskAction(token, route.params.id, data, navigation);
  };

  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      <LoadingComp loading={loading} />
      {/* header */}
      <View style={{backgroundColor: colors.primary, height: 80, elevation: 9}}>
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
            #{route?.params?.customer?.userId}
          </Text>
          <Text
            style={{
              color: colors.white,
              fontFamily: 'Poppins-Regular',
              fontSize: 14,
            }}>
            {route?.params?.customer?.phone === null ? "-" : route?.params?.customer?.phone}
          </Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View>
          <FormInputPrimaryComp
            value={route?.params?.sparepart}
            title={'Sparepart'}
            editable={false}
          />
        </View>
        <View>
          <FormInputPrimaryComp
            value={route?.params?.problemDesc}
            title={'Deskripsi Permalsahan'}
            editable={false}
          />
        </View>
        <View>
          <FormInputPrimaryComp
            value={route?.params?.reportDesc}
            title={'Report Permasalahan'}
            editable={false}
          />
        </View>

        <View style={{alignItems: 'center', marginTop: 35}}>
          <TouchableOpacity
            onPress={() => {
              handleCheckoutTask();
            }}
            style={{
              backgroundColor: colors.primary,
              width: Dimensions.get('screen').width * 0.5,
              height: 48,
              borderRadius: 10,
            }}>
            <View style={{alignItems: 'center', marginTop: 15}}>
              <Text
                style={{
                  color: colors.white,
                  fontFamily: 'Poppins-Regular',
                  fontSize: 13,
                }}>
                Check out
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const mapStateToProps = state => {
  return state.dataTask;
};

const mapDispatchToProps = {
  checkoutTaskAction,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(AbsenCheckoutScreen);
