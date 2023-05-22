import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  Alert,
  FlatList,
  ScrollView,
} from 'react-native';
import FormInputPrimaryComp from '../component/FormInputComp';
import colors from '../styles/colors';
import {BottomSheet} from 'react-native-elements';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icons from 'react-native-vector-icons/Feather';
import {connect, useSelector} from 'react-redux';
import {areaAction} from '../store/actions/customer/area';

const DataStep1 = ({currentNext, data, areaAction}) => {
  const [modalArea, setModalArea] = useState(false);
  //nama
  const [name, setName] = useState('');
  //email
  const [email, setEmail] = useState('');
  // address
  const [address, setAddress] = useState('');
  // area
  const [areaID, setAreaID] = useState('');
  const [selectAreaName, setSelectAreaName] = useState('');
  const area = useSelector(state => state.dataArea.area);

  useEffect(() => {
    fetchDataArea();
  }, []);

  const fetchDataArea = () => {
    areaAction();
  };

  // save data
  const saveData = async token => {
    try {
      await AsyncStorage.setItem('fullname', name);
      await AsyncStorage.setItem('email', email);
      await AsyncStorage.setItem('areaId', areaID.toString());
      await AsyncStorage.setItem('address', address);
    } catch (error) {
      console.log(error);
    }
  };

  const lanjut = () => {
    if (name == '') {
      Alert.alert('Peringatan', 'Harus mengisi nama anda');
    } else if (email == '') {
      Alert.alert('Peringatan', 'Harus mengisi email anda');
    } else if (selectAreaName == '') {
      Alert.alert('Peringatan', 'Harus mengisi area anda');
    } else {
      let data = {
        fullname: name,
        email: email,
        areaId: areaID,
        address: address,
      };
      // save data
      saveData(data.fullname, data.email, data.areaId, data.address);
      currentNext();
    }
  };

  const renderItem = ({item, index}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          setSelectAreaName(item.name);
          setAreaID(item.id);
          setModalArea(false);
        }}
        style={{marginVertical: 8}}>
        <Text
          style={{
            color: colors.black,
            fontFamily: 'Poppins-Regular',
            fontSize: 14,
          }}>
          {item.name}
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

  return (
    <View style={{flex: 1, backgroundColor: colors.white, paddingBottom: 130}}>
      <View style={{marginTop: 25}}>
        <FormInputPrimaryComp
          title={'Nama'}
          placeholder={'Masukan nama anda'}
          value={name}
          onChangeText={val => {
            setName(val);
          }}
        />
      </View>

      <View style={{}}>
        <FormInputPrimaryComp
          title={'Email'}
          placeholder={'Masukan email anda'}
          value={email}
          onChangeText={val => {
            setEmail(val);
          }}
        />
      </View>

      <View style={{}}>
        <FormInputPrimaryComp
          title={'Address'}
          placeholder={'Masukan address anda'}
          value={address}
          onChangeText={val => {
            setAddress(val);
          }}
        />
      </View>

      <View style={{paddingHorizontal: 15, marginTop: 10}}>
        <Text
          style={{
            color: colors.black,
            fontFamily: 'Poppins-Regular',
            fontSize: 14,
          }}>
          Area
        </Text>
      </View>
      <TouchableOpacity
        onPress={() => {
          setModalArea(true);
        }}
        style={{alignItems: 'center', marginTop: 8}}>
        <View
          style={{
            borderWidth: 1,
            width: Dimensions.get('screen').width * 0.9,
            height: 48,
            borderRadius: 10,
          }}>
          <View style={{paddingHorizontal: 15, marginTop: 14}}>
            <Text
              style={{
                color: colors.black,
                fontFamily: 'Poppins-Regular',
                fontSize: 14,
              }}>
              {selectAreaName == '' ? 'Pilih area anda' : selectAreaName}
            </Text>
          </View>
        </View>
      </TouchableOpacity>

      <View
        style={{
          // backgroundColor: colors.white,
          // elevation: 20,
          paddingHorizontal: 16,
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 15,
        }}>
        <TouchableOpacity
          style={{
            width: 100,
            height: 42,
            backgroundColor: colors.primary,
            borderRadius: 10,
            alignSelf: 'flex-end',
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => {
            lanjut();
          }}>
          <Text
            style={{
              fontSize: 12,
              fontWeight: '500',
              lineHeight: 18,
              color: colors.white,
            }}>
            Lanjutkan
          </Text>
        </TouchableOpacity>
      </View>

      <BottomSheet isVisible={modalArea}>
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
              Pilih Area
            </Text>
            <TouchableOpacity
              onPress={() => {
                setModalArea(false);
              }}>
              <Icons name="x" size={20} color={colors.black} />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={{marginTop: 15}}
            showsVerticalScrollIndicator={false}>
            <FlatList data={area} renderItem={renderItem} />
          </ScrollView>
        </View>
      </BottomSheet>
    </View>
  );
};

const mapStateToProps = state => {
  return state.dataArea;
};

const mapDispatchToProps = {
  areaAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(DataStep1);
