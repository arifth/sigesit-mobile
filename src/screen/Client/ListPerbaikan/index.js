import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Alert,
  ScrollView,
} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import colors from '../../../styles/colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {profileAction} from '../../../store/actions/customer/profile';
import {perbaikanMesinAction} from '../../../store/actions/customer/mesin';
import {useSelector, connect} from 'react-redux';
import Icons from 'react-native-vector-icons/Feather';
import moment from 'moment';
import {useIsFocused} from '@react-navigation/native';
import {TextMask} from 'react-native-masked-text';

const ListPerbaikanScreen = ({
  navigation,
  profileAction,
  perbaikanMesinAction,
}) => {
  const [token, setToken] = useState(null);
  const service = useSelector(state => state.dataMesin.service_record_mesin);
  console.log(service, 'service');
  const isFocused = useIsFocused();

  useEffect(() => {
    // get data login
    async function getDataLogin() {
      try {
        const token = await AsyncStorage.getItem('user_token');
        setToken(token);
        if (isFocused) {
          profileAction(token);
          perbaikanMesinAction(token);
        }
      } catch (e) {
        ////console.log(e)
      }
    }
    getDataLogin();
  }, [isFocused]);

  const renderItem = ({item, index}) => {
    return item.isRated == true && item.status.status === 'Closed' ? null : (
      <>
        <View
          style={{
            backgroundColor: colors.white,
            elevation: 2,
            width: Dimensions.get('screen').width * 0.9,
            marginVertical: 5,
            marginHorizontal: 5,
            borderRadius: 8,
          }}>
          <TouchableOpacity
            onPress={() => {
              if (item.status?.status === 'In Progress') {
                navigation.navigate('Tracking', item);
              } else {
                navigation.navigate('DetailPerbaikan', item.id);
              }
            }}>
            <View
              style={{paddingHorizontal: 10, marginTop: 10, marginBottom: 10}}>
              <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <Text
                  style={{
                    color: colors.placeholder,
                    fontFamily: 'Poppins-SemiBold',
                    fontSize: RFValue(12),
                  }}>
                  Status
                </Text>
                <Text
                  style={{
                    color: colors.primary,
                    fontFamily: 'Poppins-SemiBold',
                    fontSize: RFValue(12),
                  }}>
                  {item?.status?.status}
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
                <TextMask
                  type={'money'}
                  options={{
                    precision: 0,
                    separator: '.',
                    delimiter: '.',
                    unit: 'Rp ',
                    suffixUnit: '',
                  }}
                  value={item?.bill == null ? '-' : item?.bill}
                  style={{
                    color: colors.black,
                    fontFamily: 'Poppins-SemiBold',
                    fontSize: RFValue(12),
                  }}
                />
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
                  Deskripsi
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
          </TouchableOpacity>
        </View>
      </>
    );
  };

  return (
    <View style={{flex: 1}}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}>
        <View style={{alignItems: 'center', marginTop: 25}}>
          <FlatList
            data={service}
            renderItem={renderItem}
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

        <View style={{height: 110}} />
      </ScrollView>

      <View
        style={{
          flex: 1,
          alignSelf: 'flex-end',
          position: 'absolute',
          flexDirection: 'row',
          marginTop: Dimensions.get('screen').height / 1.35,
        }}>
        <TouchableOpacity
          style={{
            marginRight: 20,
            backgroundColor: colors.primary,
            elevation: 1,
            borderRadius: 5,
          }}
          onPress={() => {
            navigation.navigate('TambahPerbaikan');
          }}>
          <View
            style={{
              paddingHorizontal: 10,
              marginTop: 10,
              marginBottom: 10,
              flexDirection: 'row',
            }}>
            <Icons name="plus" size={20} color={colors.white} />
            <Text
              style={{
                color: colors.white,
                marginLeft: 5,
                fontFamily: 'Poppins-Regular',
                fontSize: RFValue(14),
              }}>
              Tambah Perbaikan
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const mapStateToProps = state => {
  return {
    ...state.dataProfile,
    ...state.dataMesin,
  };
};

const mapDispatchToProps = {
  profileAction,
  perbaikanMesinAction,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(ListPerbaikanScreen);
