import React, {useState, useEffect} from 'react';
import {View, Text, Dimensions, FlatList, Image} from 'react-native';
import colors from '../../../../styles/colors';
import {serviceRecordMesinAction} from '../../../../store/actions/customer/mesin';
import {connect, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {RFValue} from 'react-native-responsive-fontsize';
import moment from 'moment/moment';

const HistoryMesin = ({serviceRecordMesinAction, route}) => {
  console.log(route, 'route');
  const [token, setToken] = useState(null);
  const historyMesin = useSelector(state => state.dataMesin.service_mesin.data);
  console.log(historyMesin, 'history');

  useEffect(() => {
    // get data login
    async function getDataLogin() {
      try {
        const token = await AsyncStorage.getItem('user_token');
        serviceRecordMesinAction(route.params, token);
        setToken(token);
      } catch (e) {
        ////console.log(e)
      }
    }
    getDataLogin();
  }, []);

  const renderItem = ({item, index}) => {
    return (
      <View
        style={{
          backgroundColor: colors.white,
          elevation: 3,
          marginHorizontal: 4,
          marginVertical: 4,
          width: Dimensions.get('screen').width * 0.9,
          borderRadius: 5,
        }}>
        <View
          style={{
            paddingHorizontal: 15,
            marginTop: 15,
            marginBottom: 15,
          }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text
              style={{
                color: colors.placeholder,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
              }}>
              No Task
            </Text>
            <Text
              style={{
                color: colors.black,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
              }}>
              {item.taskId}
            </Text>
          </View>

          <View
            style={{
              borderBottomWidth: 1,
              marginTop: 10,
              borderBottomColor: colors.placeholder,
            }}
          />

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 10,
            }}>
            <Text
              style={{
                color: colors.placeholder,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
              }}>
              Waktu Service
            </Text>
            <Text
              style={{
                color: colors.black,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
              }}>
              {moment(item.requestTime).format('DD MMM YYYY')}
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
                color: colors.placeholder,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
              }}>
              Nama Teknisi
            </Text>
            <Text
              style={{
                color: colors.black,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
              }}>
              {item?.technician?.fullName == null
                ? '-'
                : item?.technician?.fullName}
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
                color: colors.placeholder,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
              }}>
              Spare Part
            </Text>
            <Text
              style={{
                color: colors.black,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
              }}>
              {item?.sparepart == null ? '-' : item?.sparepart}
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
                color: colors.placeholder,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
              }}>
              Counter Mesin Sebelum Perbaikan
            </Text>
            <Text
              style={{
                color: colors.black,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
              }}>
              {item?.startCounter == null ? '-' : item?.startCounter}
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
                color: colors.placeholder,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
              }}>
              Counter Mesin Selesai Perbaikan
            </Text>
            <Text
              style={{
                color: colors.black,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
              }}>
              {item?.lastCounter == null ? '-' : item?.lastCounter}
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
                color: colors.placeholder,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
              }}>
              Metode Pembayaran
            </Text>
            <Text
              style={{
                color: colors.black,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
              }}>
              {item?.payment?.paymentMethod == null
                ? '-'
                : item?.payment?.paymentMethod}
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
                color: colors.placeholder,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
              }}>
              Biaya
            </Text>
            <Text
              style={{
                color: colors.black,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
              }}>
              {item?.bill == null ? '-' : item?.bill}
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'column',
              marginTop: 5,
            }}>
            <Text
              style={{
                color: colors.placeholder,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
              }}>
              Deskripsi Permasalahan
            </Text>
            <Text
              style={{
                color: colors.black,
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
              }}>
              {item?.problemDesc == null ? '-' : item?.problemDesc}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      <View style={{marginTop: 25, alignItems: 'center'}}>
        <FlatList
          data={historyMesin?.serviceRecord}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={() => {
            return (
              <View
                style={{
                  alignItems: 'center',
                  marginTop: Dimensions.get('screen').height * 0.19,
                }}>
                <Image
                  source={require('../../../../assets/images/empty.png')}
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

        <View style={{height: 30}} />
      </View>
    </View>
  );
};

const mapStateToProps = state => {
  return state.dataMesin;
};

const mapDispatchToProps = {
  serviceRecordMesinAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(HistoryMesin);
