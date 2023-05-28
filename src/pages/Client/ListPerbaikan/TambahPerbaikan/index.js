import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
  Dimensions,
  FlatList,
} from 'react-native';
import colors from '../../../../styles/colors';
import Icons from 'react-native-vector-icons/Feather';
import {launchImageLibrary} from 'react-native-image-picker';
import FormInputPrimaryComp from '../../../../component/FormInputComp';
import {RFValue} from 'react-native-responsive-fontsize';
import ButtonPrimaryComp from '../../../../component/ButtonPrimaryComp';
import {
  mesinCategoryAction,
  postPerbaikanMesin,
} from '../../../../store/actions/customer/mesin';
import {paymentAction} from '../../../../store/actions/customer/payment';
import {profileAction} from '../../../../store/actions/customer/profile';
import {connect, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoadingComp from '../../../../component/LoadingComp';
import {BottomSheet} from 'react-native-elements';

const TambahPerbaikanScreen = ({
  navigation,
  mesinCategoryAction,
  paymentAction,
  profileAction,
  postPerbaikanMesin,
}) => {
  const [modalMesinRef, setModalMesinRef] = useState(false);
  const [modalPaymenRef, setModalPaymentRef] = useState(false);
  const [token, setToken] = useState(null);
  const [nomorMesinID, setNomorMesinID] = useState('');
  const [nomorMesin, setNomorMesin] = useState('');
  const [keterangan, setKeterangan] = useState('');
  const [imageMesin, setImageMesin] = useState([]);
  const [mesinCategoryTitle, setMesinCategoryTitle] = useState('');
  const [hidePayment, setHidePayment] = useState(false);
  const [paymentMethodTitle, setPaymentMethodTitle] = useState('');
  const [paymentMethodID, setPaymentMethodID] = useState('');
  const loading = useSelector(state => state.dataMesin.loading);
  // const categoryMachine = useSelector(state => state.dataMesin?.mesin_category);
  const paymentMethod = useSelector(state => state.dataPayment?.payment);
  const listMesin = useSelector(state => state.dataProfile?.profile?.machines);
  // console.log(listMesin, 'list mesin');

  useEffect(() => {
    // get data login
    async function getDataLogin() {
      try {
        const token = await AsyncStorage.getItem('user_token');
        getMesinCategory(token);
        profileAction(token);
        setToken(token);
      } catch (e) {}
    }
    getDataLogin();
  }, []);

  // user
  const getMesinCategory = token => {
    mesinCategoryAction(token);
  };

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
      if (imageMesin.length > 2) {
        Alert.alert('Peringatan', 'Maks 3 Foto');
      } else {
        setImageMesin(imageMesin.concat(response.assets[0].uri));
      }
    });
  };

  const deleteImage = i => {
    let newFormLink = [...imageMesin];
    newFormLink.splice(i, 1);
    setImageMesin(newFormLink);
  };

  const renderItemMesin = ({item, index}) => {
    console.log(item, 'item');
    return (
      <TouchableOpacity
        onPress={() => {
          setNomorMesinID(item.id);
          setNomorMesin(item.machineId);
          if (
            item?.category?.category == 'Kontrak Service' ||
            item?.category?.category == 'Rental' ||
            item?.category?.category == 'Garansi'
          ) {
            setHidePayment(false);
            setMesinCategoryTitle(item?.category?.category);
          } else {
            setHidePayment(true);
            paymentAction(token);
            setMesinCategoryTitle(item?.category?.category);
          }
          setModalMesinRef(false);
        }}
        style={{marginVertical: 8}}>
        <Text
          style={{
            color: colors.black,
            fontFamily: 'Poppins-Regular',
            fontSize: 14,
          }}>
          {item.machineId}
        </Text>
        <View
          style={{
            borderBottomWidth: 1,
            marginTop: 10,
            borderBottomColor: colors.gray4,
          }}
        />
      </TouchableOpacity>
    );
  };

  const renderItemPayment = ({item, index}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          setPaymentMethodTitle(item.paymentMethod);
          setPaymentMethodID(item.paymentMethodId);
          setModalMesinRef(false);
        }}
        style={{marginVertical: 8}}>
        <Text
          style={{
            color: colors.black,
            fontFamily: 'Poppins-Regular',
            fontSize: 14,
          }}>
          {item.paymentMethod}
        </Text>
        <View
          style={{
            borderBottomWidth: 1,
            marginTop: 10,
            borderBottomColor: colors.gray4,
          }}
        />
      </TouchableOpacity>
    );
  };

  const handlePerbaikan = () => {
    let bodyData = new FormData();
    bodyData.append('machineId', nomorMesinID);
    bodyData.append('description', keterangan);
    imageMesin.map((value, index) => {
      bodyData.append('requestImage', {
        uri: value,
        name: 'image.jpg',
        type: 'image/jpg',
      });
    });
    bodyData.append(
      'paymentMethodId',
      mesinCategoryTitle == 'Kontrak Service' ||
        mesinCategoryTitle == 'Rental' ||
        mesinCategoryTitle == 'Garansi'
        ? 3
        : paymentMethodID,
    );
    postPerbaikanMesin(bodyData, token, navigation);
  };

  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      <LoadingComp loading={loading} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{paddingHorizontal: 15, marginTop: 15}}>
          {/* foto mesin */}
          <View>
            <Text
              style={{
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(12),
                color: colors.black,
              }}>
              Foto Kerusakan Mesin (Maks 3 Foto)
            </Text>
          </View>
          <View style={{flexDirection: 'row'}}>
            <TouchableOpacity
              onPress={() => {
                if (imageMesin.length > 2) {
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
                  source={require('../../../../assets/icons/upload.png')}
                  style={{width: 30, height: 30}}
                />
              </View>
            </TouchableOpacity>
            <ScrollView showsHorizontalScrollIndicator={false} horizontal>
              {imageMesin.map((img, i) => {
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

        <View style={{marginTop: 10, paddingHorizontal: 15}}>
          <Text
            style={{
              color: colors.black,
              fontFamily: 'Poppins-Regular',
              fontSize: RFValue(14),
            }}>
            Nomor Mesin
          </Text>
          <TouchableOpacity
            onPress={() => {
              setModalMesinRef(true);
            }}
            style={{
              borderWidth: 1,
              height: 48,
              width: Dimensions.get('screen').width * 0.9,
              borderRadius: 10,
              marginTop: 10,
            }}>
            <View style={{paddingHorizontal: 10, marginTop: 15}}>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                {nomorMesin == '' ? 'Pilih nomor mesin anda' : nomorMesin}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        <View style={{marginTop: 10, paddingHorizontal: 15}}>
          <Text
            style={{
              color: colors.black,
              fontFamily: 'Poppins-Regular',
              fontSize: RFValue(14),
            }}>
            Kategori Mesin
          </Text>
          <TouchableOpacity
            onPress={() => {}}
            disabled={true}
            style={{
              borderWidth: 1,
              height: 48,
              width: Dimensions.get('screen').width * 0.9,
              borderRadius: 10,
              marginTop: 10,
            }}>
            <View style={{paddingHorizontal: 10, marginTop: 15}}>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                }}>
                {mesinCategoryTitle == ''
                  ? ' Masukan kategori mesin anda'
                  : mesinCategoryTitle}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        {hidePayment == false ? null : (
          <View style={{marginTop: 10, paddingHorizontal: 15}}>
            <Text
              style={{
                color: colors.black,
                fontFamily: 'Poppins-Regular',
                fontSize: RFValue(14),
              }}>
              Metode Pembayaran
            </Text>
            <TouchableOpacity
              style={{
                borderWidth: 1,
                height: 48,
                width: Dimensions.get('screen').width * 0.9,
                borderRadius: 10,
                marginTop: 10,
              }}
              onPress={() => {
                setModalPaymentRef(true);
              }}>
              <View style={{paddingHorizontal: 10, marginTop: 15}}>
                <Text
                  style={{
                    color: colors.black,
                    fontFamily: 'Poppins-Regular',
                    fontSize: RFValue(12),
                  }}>
                  {paymentMethodTitle == ''
                    ? 'Masukan metode pembayaran anda'
                    : paymentMethodTitle}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        )}

        <FormInputPrimaryComp
          placeholder={'masukan deskripsi kerusakan anda'}
          title={'Deskripsi Kerusakan (tuliskan detail kerusakan mesin) '}
          value={keterangan}
          onChangeText={value => {
            setKeterangan(value);
          }}
        />
      </ScrollView>

      <ButtonPrimaryComp
        onPress={() => {
          handlePerbaikan();
        }}
        title={'Simpan'}
      />

      <BottomSheet isVisible={modalMesinRef}>
        <View
          style={{
            backgroundColor: colors.white,
            borderTopLeftRadius: 15,
            borderTopRightRadius: 15,
            paddingHorizontal: 16,
            paddingVertical: 16,
          }}>
          {/* header */}
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <Text
              style={{
                color: colors.black,
                fontFamily: 'Poppins-SemiBold',
                fontSize: 14,
              }}>
              Pilih mesin
            </Text>
            <TouchableOpacity
              onPress={() => {
                setModalMesinRef(false);
              }}>
              <Icons name="x" size={20} color={colors.black} />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={{marginTop: 15}}
            showsVerticalScrollIndicator={false}>
            <FlatList data={listMesin} renderItem={renderItemMesin} />
          </ScrollView>
        </View>
      </BottomSheet>

      <BottomSheet isVisible={modalPaymenRef}>
        <View
          style={{
            backgroundColor: colors.white,
            borderTopLeftRadius: 15,
            borderTopRightRadius: 15,
            paddingHorizontal: 16,
            paddingVertical: 16,
          }}>
          {/* header */}
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <Text
              style={{
                color: colors.black,
                fontFamily: 'Poppins-SemiBold',
                fontSize: 14,
              }}>
              Pilih metode pembayaran
            </Text>
            <TouchableOpacity
              onPress={() => {
                setModalPaymentRef(false);
              }}>
              <Icons name="x" size={20} color={colors.black} />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={{marginTop: 15}}
            showsVerticalScrollIndicator={false}>
            <FlatList data={paymentMethod} renderItem={renderItemPayment} />
          </ScrollView>
        </View>
      </BottomSheet>
    </View>
  );
};

const mapStateToProps = state => {
  return {
    dataPayment: state.dataPayment,
    dataProfile: state.dataProfile,
    dataMesin: state.dataMesin,
  };
};

const mapDispatchToProps = {
  mesinCategoryAction,
  paymentAction,
  profileAction,
  postPerbaikanMesin,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(TambahPerbaikanScreen);
