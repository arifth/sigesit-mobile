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
import {useSelector, connect} from 'react-redux';
import Icons from 'react-native-vector-icons/Feather';
import moment from 'moment';
import {useIsFocused} from '@react-navigation/native';

const ListMesinScreen = ({navigation, profileAction}) => {
  const [token, setToken] = useState(null);
  const machine = useSelector(state => state.dataProfile?.profile?.machines);
  const isFocused = useIsFocused();

  useEffect(() => {
    // get data login
    async function getDataLogin() {
      try {
        const token = await AsyncStorage.getItem('user_token');
        setToken(token);
        if (isFocused) {
          getUser(token);
        }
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

  const renderItem = ({item, index}) => {
    return (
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
            navigation.navigate('HistoryMesin', item.id);
          }}>
          <View
            style={{paddingHorizontal: 10, marginTop: 10, marginBottom: 10}}>
            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-SemiBold',
                  fontSize: RFValue(14),
                }}>
                ID Mesin
              </Text>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-SemiBold',
                  fontSize: RFValue(14),
                }}>
                {item?.machineId}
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
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                Tanggal Pembelian
              </Text>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                {moment(item.purchaseDate).format('DD MMM YYYY')}
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                Merek Mesin
              </Text>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                {item?.brand?.brand}
              </Text>
            </View>

            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                Tipe Mesin
              </Text>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                {item?.type}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={{flex: 1}}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}>
        <View style={{alignItems: 'center', marginTop: 25}}>
          <FlatList
            data={machine}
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
            navigation.navigate('ScanAddMesin', {tambah: ''});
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
              Tambah Mesin
            </Text>
          </View>
        </TouchableOpacity>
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

export default connect(mapStateToProps, mapDispatchToProps)(ListMesinScreen);
