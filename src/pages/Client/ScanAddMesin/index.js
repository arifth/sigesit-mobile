import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Alert,
} from 'react-native';
import colors from '../../../styles/colors';
import {CameraView, useCameraPermissions} from 'expo-camera';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FormInputPrimaryComp from '../../../component/FormInputComp';
import ButtonPrimaryComp from '../../../component/ButtonPrimaryComp';
import LoadingComp from '../../../component/LoadingComp';
import {connect, useSelector} from 'react-redux';
import {
  listMesinAction,
  postListMesinAction,
} from '../../../store/actions/customer/mesin';
import {profileAction} from '../../../store/actions/customer/profile';
import moment from 'moment/moment';
import axios from 'axios';
import {ENV} from '../../../config/env';

const ScanAddMesinScreen = ({
  navigation,
  listMesinAction,
  postListMesinAction,
  profileAction,
  route,
}) => {
  console.log(route, 'route');
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [mesinID, setMesinID] = useState('');
  const [purchaseDate, setPurchaseDate] = useState('');
  const customerID = useSelector(state => state?.dataProfile?.profile?.id);
  const [machineID, setMachineID] = useState('');
  const [brand, setBrand] = useState('');
  const [type, setType] = useState('');
  const [scanned, setScanned] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();

  useEffect(() => {
    async function getDataLogin() {
      try {
        const token = await AsyncStorage.getItem('user_token');
        setToken(token);
        getUser(token);
      } catch (e) {
        throw e;
      }
    }
    getDataLogin();
  }, []);

  // on succsess
  const onSuccess = e => {
    axios
      .get(`${ENV.APP_ENV}/v1/machine/by?machineId=${e.data}`, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
        },
      })
      .then(res => {
        console.log(res, 'berhasil');
        setMesinID(res.data.data.id);
        setMachineID(res.data.data.machineId);
        setBrand(res.data.data.brand.brand);
        setType(res.data.data.type);
        setPurchaseDate(res.data.data.purchaseDate);
      })
      .catch(err => {
        Alert.alert('Peringatan', err.response.data.message);
      });
  };

  const handleBarCodeScanned = result => {
    if (scanned) return;
    setScanned(true);
    onSuccess({data: result.data});
    // Reset after 1 second (like reactivateTimeout)
    setTimeout(() => setScanned(false), 1000);
  };

  // user
  const getUser = token => {
    profileAction(token);
  };

  const addScan = token => {
    // setLoading(true);
    let data = {
      purchaseDate: moment().format('YYYY-MM-DD HH:mm:ss Z'),
      customerId: customerID,
    };
    console.log(mesinID);
    console.log(`${ENV.APP_ENV}/v1/machine/${mesinID}`, 'berhasil post');
    // postListMesinAction(data, mesinID, token, navigation);
    axios
      .post(`${ENV.APP_ENV}/v1/machine/${mesinID}`, data, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + token,
          // 'Content-Type': 'multipart/form-data',
        },
      })
      .then(res => {
        console.log(res.data.data, 'berhasil');
        navigation.navigate('Client');
      })
      .catch(err => {
        console.log(err, 'error');
        Alert.alert('Peringatan', err.response.data.message);
      });
  };

  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      <LoadingComp loading={loading} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{height: 350, backgroundColor: 'black'}}>
          {!permission?.granted ? (
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Text style={{color: colors.white, marginBottom: 10}}>
                Camera permission required
              </Text>
              <TouchableOpacity onPress={requestPermission}>
                <Text style={{color: colors.primary}}>Grant Permission</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <CameraView
              style={{flex: 1}}
              barcodeScannerSettings={{barcodeTypes: ['qr']}}
              onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
            />
          )}
        </View>
        <View
          style={{flex: 1, marginTop: Dimensions.get('screen').height * 0.09}}>
          <FormInputPrimaryComp
            title={'Machine'}
            editable={false}
            placeholder={'Machine'}
            value={machineID}
          />
          <FormInputPrimaryComp
            title={'Merek'}
            editable={false}
            placeholder={'Merek'}
            value={brand}
          />

          <FormInputPrimaryComp
            title={'Type'}
            editable={false}
            placeholder={'Type'}
            value={type}
          />

          <FormInputPrimaryComp
            title={'Purchase date'}
            editable={false}
            placeholder={'Purchase date'}
            value={
              purchaseDate == null
                ? moment().format('YYYY-MM-DD HH:mm:ss Z')
                : purchaseDate
            }
            // onChangeText={val => {
            //   setPurchaseDate(val);
            // }}
          />
        </View>
      </ScrollView>

      <ButtonPrimaryComp
        onPress={() => {
          addScan(token);
        }}
        // disabled={
        //   // merk == '' || type == '' || machine == '' || purchaseDate == ''
        //   //   ? true
        //   //   : false
        // }
        title={'Simpan Perubahan'}
      />
    </View>
  );
};

const mapStateToProps = state => {
  return {
    ...state.dataMesin,
    ...state.dataProfile,
  };
};

const mapDispatchToProps = {
  listMesinAction,
  profileAction,
  postListMesinAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(ScanAddMesinScreen);
