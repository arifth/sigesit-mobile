import moment from 'moment';
import React, {useState, useEffect} from 'react';
import {View, Text, ScrollView, Image} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import ButtonPrimaryComp from '../../../../component/ButtonPrimaryComp';
import colors from '../../../../styles/colors';
// TODO: replace this star component , causing error
// import StarRating from 'react-native-star-rating';
import {detailPerbaikanAction} from '../../../../store/actions/customer/mesin';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useSelector, connect} from 'react-redux';
import {TextMask} from 'react-native-masked-text';

const DetailPerbaikan = ({route, navigation, detailPerbaikanAction}) => {
  const [token, setToken] = useState(null);
  const [rate, setRate] = useState(0);
  // detail_service
  const detail_service = useSelector(state => state.dataMesin.detail_service);
  console.log(detail_service, 'detail');

  useEffect(() => {
    // get data login
    async function getDataLogin() {
      try {
        const token = await AsyncStorage.getItem('user_token');
        setToken(token);
        detailPerbaikanAction(route.params, token);
      } catch (e) {
        ////console.log(e)
      }
    }
    getDataLogin();
  }, []);

  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}>
        <View style={{paddingHorizontal: 15, marginTop: 15}}>
          <View style={{alignItems: 'center', marginTop: 20}}>
            <Image
              source={require('../../../../assets/images/profile.png')}
              style={{width: 90, height: 90}}
            />
            <View style={{marginTop: 10}}>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-SemiBold',
                  fontSize: RFValue(12),
                  textAlign: 'center',
                }}>
                {detail_service?.technician?.fullName}
              </Text>
              <Text
                style={{
                  color: colors.primary,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                  textAlign: 'center',
                }}>
                {detail_service?.technician?.userId}
              </Text>
            </View>

            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                marginVertical: 16,
              }}>
              {/* <StarRating
                disabled={true}
                emptyStar={'star'}
                fullStar={'star'}
                halfStar={'star-half-empty'}
                iconSet={'FontAwesome'}
                maxStars={5}
                required={true}
                fullStarColor={colors.yellow}
                emptyStarColor={colors.gray}
                rating={detail_service?.rating}
                buttonStyle={{marginHorizontal: 5}}
                selectedStar={rating => setRate(rating)}
              /> */}
            </View>
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 20,
            }}>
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
              {detail_service?.status?.status}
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
              {detail_service?.taskId}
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
              {moment(detail_service?.requestTime).format('DD MMM YYYY')}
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
              {detail_service?.technician?.fullName == null
                ? '-'
                : detail_service?.technician?.fullName}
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
              {detail_service?.payment?.paymentMethod == null
                ? '-'
                : detail_service?.payment?.paymentMethod}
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
              value={detail_service?.bill == null ? '-' : detail_service?.bill}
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
              {detail_service?.problemDesc == null
                ? '-'
                : detail_service?.problemDesc}
            </Text>
          </View>

          <View
            style={{
              borderBottomWidth: 1,
              marginTop: 5,
              borderBottomColor: colors.placeholder,
            }}
          />
        </View>
      </ScrollView>

      {detail_service?.rating == null && detail_service?.status?.id === 6 ? (
        <ButtonPrimaryComp
          title={'Berikan Penilaian'}
          onPress={() => {
            navigation.navigate('Penilaian', detail_service);
          }}
        />
      ) : null}

      {detail_service?.status?.status === 'Waiting Payment' &&
      detail_service.payment?.paymentMethod === 'Transfer' ? (
        <ButtonPrimaryComp
          title={'Bukti Transfer'}
          onPress={() => {
            navigation.navigate('BuktiTransfer', detail_service);
          }}
        />
      ) : null}
    </View>
  );
};

const mapStateToProps = state => {
  return {
    ...state.dataMesin,
  };
};

const mapDispatchToProps = {
  detailPerbaikanAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(DetailPerbaikan);
