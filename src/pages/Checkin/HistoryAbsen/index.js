import React, {useState, useEffect} from 'react';
import {View, Text, Image, FlatList, Dimensions, Alert} from 'react-native';
import colors from '../../../styles/colors';
import axios from 'axios';
import {ENV} from '../../../config/env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import moment from 'moment';
import {RFValue} from 'react-native-responsive-fontsize';

const HistoryAbsenScreen = ({navigation}) => {
  const [token, setToken] = useState(null);
  const [profile, setProfile] = useState('');
  const [history, setHistory] = useState([]);

  useEffect(() => {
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
  }, []);

  // user
  const getUser = token => {
    axios
      .get(`${ENV.APP_ENV}/v1/user/`, {
        headers: {
          Authorization: 'Bearer ' + token,
          Accept: 'application/json',
        },
      })
      .then(res => {
        console.log(res.data.data);
        setProfile(res.data.data);
        historyAbsensi(res.data.data.id, token);
      })
      .catch(err => {
        Alert.alert(err.response.data.message);
      });
  };

  const historyAbsensi = (id, token) => {
    axios
      .get(`${ENV.APP_ENV}/v1/attendance?userId=${id}`, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
        },
      })
      .then(res => {
        console.log(res.data.data, 'history absensi');
        setHistory(res.data.data);
      })
      .catch(err => {
        console.log(err.response.data);
      });
  };

  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      <View style={{alignItems: 'center', marginTop: 15}}>
        <FlatList
          data={history}
          renderItem={({item, index}) => {
            return (
              <View
                style={{
                  backgroundColor: colors.white,
                  elevation: 2,
                  marginVertical: 5,
                  marginHorizontal: 5,
                  width: Dimensions.get('screen').width * 0.92,
                  borderRadius: 5,
                }}>
                <View
                  style={{paddingHorizontal: 8, marginBottom: 8, marginTop: 8}}>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      marginTop: 5,
                    }}>
                    <Text
                      style={{
                        color: colors.placeholder,
                        fontFamily: 'Poppins-Regular',
                        fontSize: RFValue(14),
                      }}>
                      Status
                    </Text>

                    <Text
                      style={{
                        color: colors.primary,
                        fontFamily: 'Poppins-Regular',
                        fontSize: RFValue(14),
                      }}>
                      {item?.category?.category}
                    </Text>
                  </View>
                  <View
                    style={{
                      borderBottomWidth: 1,
                      marginTop: 5,
                      borderBottomColor: colors.container2,
                    }}
                  />
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      marginTop: 15,
                    }}>
                    <Text
                      style={{
                        color: colors.placeholder,
                        fontFamily: 'Poppins-Regular',
                        fontSize: RFValue(14),
                      }}>
                      Tanggal
                    </Text>

                    <Text
                      style={{
                        color: colors.black,
                        fontFamily: 'Poppins-Regular',
                        fontSize: RFValue(14),
                      }}>
                      {moment(item.date).format('D MMMM YYYY')}
                    </Text>
                  </View>

                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    }}>
                    <Text
                      style={{
                        color: colors.placeholder,
                        fontFamily: 'Poppins-Regular',
                        fontSize: RFValue(14),
                      }}>
                      Jam Masuk
                    </Text>

                    <Text
                      style={{
                        color: colors.black,
                        fontFamily: 'Poppins-Regular',
                        fontSize: RFValue(14),
                      }}>
                      {moment(item.checkInTime).format('HH:mm:ss')}
                    </Text>
                  </View>

                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    }}>
                    <Text
                      style={{
                        color: colors.placeholder,
                        fontFamily: 'Poppins-Regular',
                        fontSize: RFValue(14),
                      }}>
                      Jam Keluar
                    </Text>

                    <Text
                      style={{
                        color: colors.black,
                        fontFamily: 'Poppins-Regular',
                        fontSize: RFValue(14),
                      }}>
                      {item.checkOutTime == null
                        ? '-'
                        : moment(item.checkOutTime).format('HH:mm:ss')}
                    </Text>
                  </View>

                  <View>
                    <Text
                      style={{
                        color: colors.placeholder,
                        fontFamily: 'Poppins-Regular',
                        fontSize: RFValue(14),
                      }}>
                      Keterangan
                    </Text>

                    <Text
                      style={{
                        color: colors.black,
                        fontFamily: 'Poppins-Regular',
                        fontSize: RFValue(14),
                      }}>
                      {item.desc == '' ? '-' : item.desc}
                    </Text>
                  </View>
                </View>
              </View>
            );
          }}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          ListEmptyComponent={() => {
            return (
              <View
                style={{
                  alignItems: 'center',
                  marginTop: Dimensions.get('screen').height * 0.19,
                }}>
                <Image
                  source={require('../../../assets/images/empty.png')}
                  style={{width: 90, height: 90}}
                />
                <Text
                  style={{
                    color: colors.black,
                    fontFamily: 'Poppins-Regular',
                    fontSize: RFValue(14),
                    marginTop: 10,
                  }}>
                  Data tidak ada
                </Text>
              </View>
            );
          }}
        />
      </View>
    </View>
  );
};

export default HistoryAbsenScreen;
