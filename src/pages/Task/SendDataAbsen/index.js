import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import colors from '../../../styles/colors';
import FormInputPrimaryComp from '../../../component/FormInputComp';
import {launchImageLibrary} from 'react-native-image-picker';
import {RFValue} from 'react-native-responsive-fontsize';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {connect, useSelector,useDispatch} from 'react-redux';
import {reportTaskAction} from '../../../store/actions/teknisi/task';
import Icons from 'react-native-vector-icons/Feather';
import LoadingComp from '../../../component/LoadingComp';
import io from 'socket.io-client';
import { connectToSocket } from '../../../store/actions/socket';

const SendDataAbsenScreen = ({navigation, route, reportTaskAction}) => {
  const [sparePart, setSparePart] = useState('');
  const [lastCounter, setLastCounter] = useState('');
  const [reportDesc, setReportDesc] = useState('');
  const [imageReport, setImageReport] = useState([]);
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

  const chooseFile = () => {
    let options = {
      mediaType: 'photo',
      maxWidth: 300,
      maxHeight: 550,
      quality: 1,
    };
    launchImageLibrary(options, response => {
      if (response.didCancel) {
        //('User cancelled camera picker');
        return;
      } else if (response.errorCode == 'camera_unavailable') {
        Alert.alert('Camera not available on device');
        return;
      } else if (response.errorCode == 'permission') {
        Alert.alert('Permission not satisfied');
        return;
      } else if (response.errorCode == 'others') {
        Alert.alert(response.errorMessage);
        return;
      }
      if (imageReport.length > 2) {
        Alert.alert('Peringatan', 'Maks 3 Foto');
      } else {
        setImageReport(imageReport.concat(response.assets[0].uri));
      }
    });
  };

  const deleteImage = i => {
    let newFormLink = [...imageReport];
    newFormLink.splice(i, 1);
    setImageReport(newFormLink);
  };

  const handleReportTask = () => {
    let dataReportTask = new FormData();
    dataReportTask.append('reportDesc', reportDesc);
    dataReportTask.append('lastCounter', lastCounter);
    dataReportTask.append('sparepart', sparePart);
    imageReport.map((value, index) => {
      dataReportTask.append(`reportImage`, {
        uri: value,
        name: value,
        type: 'image/jpg',
      });
    });

    reportTaskAction(token, route.params.id, dataReportTask, navigation);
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
        <View style={{paddingHorizontal: 15, marginTop: 15}}>
          {/* foto report */}
          <View>
            <Text
              style={{
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
                color: colors.black,
              }}>
              Foto Mesin (Maks 3 Foto)
            </Text>
          </View>
          <View style={{flexDirection: 'row'}}>
            <TouchableOpacity
              onPress={() => {
                if (imageReport.length > 2) {
                  Alert.alert('Peringatan', 'Maks Upload Foto Mesin Hanya 3');
                } else {
                  chooseFile();
                }
              }}
              style={{
                borderWidth: 1,
                borderStyle: 'dashed',
                width: 80,
                height: 80,
                marginTop: 10,
                backgroundColor: '#F2F2F2',
                borderRadius: 10,
              }}>
              <View
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: 25,
                }}>
                <Image
                  source={require('../../../assets/icons/upload.png')}
                  style={{width: 30, height: 30}}
                />
              </View>
            </TouchableOpacity>
            <ScrollView showsHorizontalScrollIndicator={false} horizontal>
              {imageReport.map((img, i) => {
                return (
                  <View style={{marginHorizontal: 4, marginTop: 8}}>
                    <Image
                      style={{
                        width: 80,
                        height: 80,
                        borderRadius: 10,
                        marginLeft: 4,
                      }}
                      source={{uri: img}}
                    />
                    <Icons
                      name="x"
                      size={20}
                      onPress={() => {
                        Alert.alert(
                          'Peringatan',
                          'Apakah Anda Yakin Ingin Menghapus Foto Mesin Ini ?',
                          [
                            {
                              text: 'Cancel',
                              onPress: () => console.log('Cancel Pressed'),
                              style: 'cancel',
                            },
                            {text: 'OK', onPress: () => deleteImage(i)},
                          ],
                        );
                      }}
                      color={colors.primary}
                      style={{
                        position: 'absolute',
                        alignSelf: 'flex-end',
                      }}
                    />
                  </View>
                );
              })}
            </ScrollView>
          </View>
        </View>
        <View style={{}}>
          <FormInputPrimaryComp
            placeholder={'Spare Part'}
            title={'Spare Part'}
            onChangeText={value => {
              setSparePart(value);
            }}
            value={sparePart}
          />
        </View>
        <View style={{}}>
          <FormInputPrimaryComp
            placeholder={'Last Counter'}
            title={'Last Counter'}
            onChangeText={value => {
              setLastCounter(value);
            }}
            value={lastCounter}
          />
        </View>
        <View style={{}}>
          <FormInputPrimaryComp
            placeholder={'Keterangan Permasalahan'}
            title={'Keterangan Permasalahan'}
            onChangeText={value => {
              setReportDesc(value);
            }}
            value={reportDesc}
          />
        </View>

        <View style={{alignItems: 'center', marginTop: 35}}>
          <TouchableOpacity
            onPress={() => {
              // navigation.navigate('AbsenCheckout');
              handleReportTask();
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
                  Kirim Report
                </Text>
                <Image
                  source={require('../../../assets/icons/arrow-right.png')}
                  style={{width: 20, height: 20, marginLeft: 8}}
                />
              </View>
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
  reportTaskAction,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(SendDataAbsenScreen);
