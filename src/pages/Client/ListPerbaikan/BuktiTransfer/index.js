import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
  Dimensions,
} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import colors from '../../../../styles/colors';
import {RFValue} from 'react-native-responsive-fontsize';
import FormInputPrimaryComp from '../../../../component/FormInputComp';
import ButtonPrimaryComp from '../../../../component/ButtonPrimaryComp';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useSelector, connect} from 'react-redux';
import {kirimTransferAction} from '../../../../store/actions/customer/mesin';
import Icons from 'react-native-vector-icons/Feather';
import LoadingComp from '../../../../component/LoadingComp';

const BuktiTransferScreen = ({navigation, kirimTransferAction, route}) => {
  console.log(route, 'route');
  const [imagePayment, setImagePayment] = useState([]);
  const [paymentDesc, setPaymentDesc] = useState('');
  const [token, setToken] = useState(null);
  const loading = useSelector(state => state.dataMesin.loading);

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
    getDataLogin();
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
      if (imagePayment.length > 0) {
        Alert.alert('Peringatan', 'Maks 1 Foto');
      } else {
        setImagePayment(imagePayment.concat(response.assets[0].uri));
      }
    });
  };

  const handleKirimPayment = () => {
    let formBody = new FormData();
    formBody.append('paymentDesc', paymentDesc);
    formBody.append('statusId', 3);
    imagePayment.map((value, index) => {
      formBody.append(`paymentImage`, {
        uri: value,
        name: value,
        type: 'image/jpg',
      });
    });

    kirimTransferAction(route?.params?.id, token, formBody, navigation);
    console.log(formBody, 'form');
  };

  const deleteImage = i => {
    let newFormLink = [...imagePayment];
    newFormLink.splice(i, 1);
    setImagePayment(newFormLink);
  };

  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      <LoadingComp loading={loading} />
      <ScrollView>
        <View style={{paddingHorizontal: 15, marginTop: 15}}>
          {/* foto bukti transfer */}
          <View>
            <Text
              style={{
                fontFamily: 'Poppins-SemiBold',
                fontSize: RFValue(13),
                color: colors.black,
              }}>
              Foto Bukti Transfer
            </Text>
          </View>
          <View style={{flexDirection: 'row'}}>
            <TouchableOpacity
              onPress={() => {
                if (imagePayment.length > 0) {
                  Alert.alert('Peringatan', 'Maks Upload Foto Mesin Hanya 1');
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
              {imagePayment.map((img, i) => {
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

        <View>
          <FormInputPrimaryComp
            value={paymentDesc}
            onChangeText={value => {
              setPaymentDesc(value);
            }}
            title={'Keterangan Pembayaran'}
            placeholder={'masukan keterangan pembayaran anda'}
          />
        </View>
      </ScrollView>

      <View style={{position: 'absolute', bottom: 25, alignSelf: 'center'}}>
        <TouchableOpacity
          onPress={() => {
            handleKirimPayment();
          }}
          style={{
            backgroundColor: colors.primary,
            width: Dimensions.get('screen').width * 0.9,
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
                Kirim
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};
const mapStateToProps = state => {
  console.log(state);
  return {
    ...state.dataMesin,
  };
};

const mapDispatchToProps = {
  kirimTransferAction,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(BuktiTransferScreen);
