import React, {useState, useEffect} from 'react';
import {View, Text, Image, Dimensions, FlatList} from 'react-native';
import colors from '../../styles/colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useSelector, connect} from 'react-redux';
import {getPerformance} from '../../store/actions/teknisi/performance';
import {RFValue} from 'react-native-responsive-fontsize';
import DataTable, {COL_TYPES} from 'react-native-datatable-component';
import {useIsFocused} from '@react-navigation/native';

const PerformanceScreen = ({navigation, getPerformance}) => {
  const [token, setToken] = useState(null);
  const perform = useSelector(state => state.dataPerformance.performance);
  const isFocused = useIsFocused();

  useEffect(() => {
    // get data login
    async function getDataLogin() {
      try {
        const token = await AsyncStorage.getItem('user_token');
        if (isFocused) {
          getPerformance(token);
        }
        setToken(token);
      } catch (e) {
        ////console.log(e)
      }
    }
    getDataLogin();
  }, [isFocused]);

  return (
    <View style={{flex: 1, backgroundColor: colors.primary}}>
      <View
        style={{
          alignItems: 'center',
          marginTop: Dimensions.get('screen').height * 0.07,
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <View
            style={{flexDirection: 'column', marginTop: 15, marginRight: 15}}>
            <Text
              style={{
                textAlign: 'center',
                marginBottom: 8,
                fontFamily: 'Poppins-Regular',
                color: colors.white,
                fontSize: RFValue(14),
              }}>
              {perform[1]?.fullName}
            </Text>
            <Image
              source={
                perform[1]?.image == null
                  ? require('../../assets/images/profile.png')
                  : {uri: perform[1]?.image}
              }
              style={{
                width: 90,
                height: 90,
                borderRadius: 90,
                // marginTop: Dimensions.get('screen').height * 0.05,
                // marginRight: 15,
              }}
            />
          </View>

          <View style={{flexDirection: 'column'}}>
            <Text
              style={{
                textAlign: 'center',
                marginBottom: 8,
                fontFamily: 'Poppins-Regular',
                color: colors.white,
                fontSize: RFValue(14),
              }}>
              {perform[0]?.fullName}
            </Text>
            <Image
              source={
                perform[0]?.image == null
                  ? require('../../assets/images/profile.png')
                  : {uri: perform[0]?.image}
              }
              style={{width: 90, height: 90, borderRadius: 90}}
            />
          </View>

          <View
            style={{flexDirection: 'column', marginTop: 15, marginLeft: 15}}>
            <Text
              style={{
                textAlign: 'center',
                marginBottom: 8,
                fontFamily: 'Poppins-Regular',
                color: colors.white,
                fontSize: RFValue(14),
              }}>
              {perform[2]?.fullName}
            </Text>
            <Image
              source={
                perform[2]?.image == null
                  ? require('../../assets/images/profile.png')
                  : {uri: perform[2]?.image}
              }
              style={{
                width: 90,
                height: 90,
                borderRadius: 90,
              }}
            />
          </View>
        </View>
      </View>

      <View
        style={{
          width: Dimensions.get('screen').width * 0.9,
          alignSelf: 'center',
          marginTop: 25,
          // flex: 1,
        }}>
        <DataTable
          data={
            Array.isArray(perform) &&
            perform?.map((value, index) => {
              console.log(value, 'value');
              return {
                no: index + 1,
                nama: value.fullName,
                point: value.point,
                rate: value.rating,
                posisi: value?.position,
              };
            })
          } // list of objects
          colNames={['posisi', 'nama', 'point', 'rate']} //List of Strings
          colSettings={[
            // {name: 'no', type: COL_TYPES.STRING, width: '18%'},
            {name: 'posisi', type: COL_TYPES.STRING, width: '22%'},
            {name: 'nama', type: COL_TYPES.STRING, width: '25%'},
            {name: 'point', type: COL_TYPES.STRING, width: '25%'},
            {name: 'rate', type: COL_TYPES.STRING, width: '25%'},
          ]}
          //List of Objects
          noOfPages={1} //number
          pagination={false}
          backgroundColor={colors.white} //Table Background Color
          headerLabelStyle={{color: colors.primary}} //Text Style Works
        />
      </View>
    </View>
  );
};

const mapStateToProps = state => {
  return state.dataPerformance;
};

const mapDispatchToProps = {
  getPerformance,
};

export default connect(mapStateToProps, mapDispatchToProps)(PerformanceScreen);
