import React, {useState, useEffect} from 'react';
import {View, Text, ScrollView, Image} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import colors from '../../../styles/colors';
// TODO: replace this star component , causing error
// import StarRating from 'react-native-star-rating';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useSelector, connect} from 'react-redux';
import ButtonPrimaryComp from '../../../component/ButtonPrimaryComp';
import FormInputPrimaryComp from '../../../component/FormInputComp';
import {rateAction} from '../../../store/actions/customer/mesin';

const PenilaianRatingTeknisi = ({route, navigation, rateAction}) => {
  console.log(route);
  const [token, setToken] = useState(null);
  const [rate, setRate] = useState(0);
  const [ratingDesc, setRatingDesc] = useState('');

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

  const handleRating = () => {
    let data = {
      rating: rate.toString(),
      ratingDesc: ratingDesc,
    };
    rateAction(route?.params?.id, token, data, navigation);
  };

  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}>
        <View style={{paddingHorizontal: 15, marginTop: 15}}>
          <View style={{alignItems: 'center', marginTop: 20}}>
            <Image
              source={require('../../../assets/images/profile.png')}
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
                {route?.params?.technician?.fullName}
              </Text>
              <Text
                style={{
                  color: colors.primary,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(12),
                  textAlign: 'center',
                }}>
                {route?.params?.technician?.userId}
              </Text>
            </View>

            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                marginVertical: 16,
              }}>
              {/* <StarRating
                disabled={false}
                emptyStar={'star'}
                fullStar={'star'}
                halfStar={'star-half-empty'}
                iconSet={'FontAwesome'}
                maxStars={5}
                required={true}
                fullStarColor={colors.yellow}
                emptyStarColor={colors.gray}
                rating={rate}
                buttonStyle={{marginHorizontal: 5}}
                selectedStar={rating => setRate(rating)}
              /> */}
            </View>
          </View>
        </View>

        <FormInputPrimaryComp
          value={ratingDesc}
          onChangeText={value => {
            setRatingDesc(value);
          }}
          title={'Keterangan Penilaian'}
          placeholder={'masukan penilaian anda'}
        />
      </ScrollView>

      <ButtonPrimaryComp
        title={'Simpan'}
        onPress={() => {
          handleRating();
        }}
      />
    </View>
  );
};

const mapStateToProps = state => {
  return {
    ...state.dataMesin,
  };
};

const mapDispatchToProps = {
  rateAction,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(PenilaianRatingTeknisi);
