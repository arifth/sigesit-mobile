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
import {connect, useSelector,useDispatch} from 'react-redux';
import {startTaskAction} from '../../../store/actions/teknisi/task';
import moment from 'moment';
import Icons from 'react-native-vector-icons/AntDesign';
import LoadingComp from '../../../component/LoadingComp';
import io from 'socket.io-client';
import { connectToSocket } from '../../../store/actions/socket';

const DetailTaskScreen = ({navigation, route, startTaskAction}) => {
  console.log(route,'route');
  const [token, setToken] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [bannerTask, setBannerTask] = useState('');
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
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{alignItems: 'center', marginTop: 25}}>
          <Text
            style={{
              color: colors.black,
              fontFamily: 'Poppins-SemiBold',
              fontSize: 18,
            }}>
            Perbaikan mesin FotoKopi
          </Text>
        </View>
        <View style={{paddingHorizontal: 15, marginTop: 25}}>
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
              marginTop: 10,
              textAlign: 'justify',
            }}>
            {route?.params?.problemDesc}
          </Text>
        </View>

        {route.params.status?.status == 'Resolved' ? (
          <View style={{alignItems: 'center', marginTop: 20}}>
            <FlatList
              data={route.params.image}
              renderItem={renderItem}
              horizontal={true}
            />
          </View>
        ) : null}
      </ScrollView>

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
