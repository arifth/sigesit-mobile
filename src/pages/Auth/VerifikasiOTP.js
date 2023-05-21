import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Dimensions,
  TextInput,
} from 'react-native';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import colors from '../../styles/colors';
import LoadingComp from '../../component/LoadingComp';
import {connect, useSelector} from 'react-redux';
import {
  verifikasiOTPAction,
  verifikasiResendOTPAction,
} from '../../store/actions/customer/auth';
import {RFValue} from 'react-native-responsive-fontsize';

const VerifikasiOTPScreen = ({
  navigation,
  route,
  verifikasiOTPAction,
  verifikasiResendOTPAction,
}) => {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(
    useSelector(state => state.dataAuth.loading),
  );
  const [timerSecond, setTimerSecond] = useState(10);
  const [isTimerStart, setIsTimerStart] = useState(false);

  useEffect(() => {
    if (!isTimerStart) {
      timerStart();
    }
  }, []);

  const timerStart = () => {
    setIsTimerStart(true);
    let sec = timerSecond;
    let extraZero = '0';
    let timer = setInterval(() => {
      sec--;
      extraZero = sec - 1 < 9 ? '0' : '';
      sec = extraZero + sec;
      setTimerSecond(sec);
      if (sec <= 0) {
        clearInterval(timer);
        setIsTimerStart(false);
        setTimerSecond(10);
      }
    }, 1000);
  };

  const kirimUlang = () => {
    let data = {
      email: route.params.email,
    };
    verifikasiResendOTPAction(data, navigation);
    timerStart();
  };

  const verifikasiEmail = () => {
    let dataVerifikasi = {
      email: route.params.email,
      token: otp,
    };
    verifikasiOTPAction(dataVerifikasi, navigation);
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      <LoadingComp loading={loading} />
      <ScrollView
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}>
        <View style={{alignItems: 'center', marginTop: 35}}>
          <Text
            style={{
              color: colors.container3,
              fontFamily: 'Poppins-Regular',
              fontSize: RFValue(14),
            }}>
            Kode verifikasi telah terkirim ke email
          </Text>
          <Text
            style={{
              color: colors.black,
              fontFamily: 'Poppins-SemiBold',
              fontSize: RFValue(14),
            }}>
            {route?.params?.email}
          </Text>
        </View>
        <View style={{alignItems: 'center', marginTop: 35}}>
          <Text
            style={{
              color: colors.black,
              fontFamily: 'Poppins-Regular',
              fontSize: RFValue(12),
            }}>
            Masukan kode verifikasi
          </Text>

          {/* <OTPInputView
            style={styles.otp}
            pinCount={4}
            keyboardType="number-pad"
            autoFocusOnLoad
            codeInputFieldStyle={styles.codeInput}
            codeInputHighlightStyle={styles.hightLight}
            onCodeChanged={val => setOtp(val)}
          /> */}
          <View style={{alignItems: 'center', marginTop: 15}}>
            <View
              style={{
                borderWidth: 1,
                width: Dimensions.get('screen').width * 0.5,
                borderRadius: 10,
                height: 48,
              }}>
              <View style={{alignItems: 'center'}}>
                <TextInput
                  value={otp}
                  onChangeText={value => {
                    setOtp(value);
                  }}
                  placeholder={'XXXX'}
                  placeholderTextColor={colors.container}
                  keyboardType="numeric"
                  style={{
                    fontFamily: 'Poppins-Regular',
                    fontSize: RFValue(12),
                    color: colors.black,
                  }}
                />
              </View>
            </View>
          </View>
        </View>

        <Text
          style={{
            color: colors.black,
            textAlign: 'center',
            fontFamily: 'Poppins-Regular',
            fontSize: RFValue(14),
            marginTop: 15,
          }}>
          OTP akan kadaluarsa dalam waktu
        </Text>
        {isTimerStart && (
          <Text
            style={{
              color: colors.black,
              textAlign: 'center',
              fontSize: RFValue(14),
            }}>
            {timerSecond}s
          </Text>
        )}
        {!isTimerStart ? (
          <Text style={{color: 'transparent'}}>({timerSecond} s)</Text>
        ) : null}
        {!isTimerStart ? (
          <TouchableOpacity
            onPress={() => {
              kirimUlang();
            }}>
            <Text
              style={{
                color: 'red',
                textAlign: 'center',
              }}>
              {' '}
              Kirim ulang{' '}
            </Text>
          </TouchableOpacity>
        ) : null}
      </ScrollView>

      <View
        style={{
          position: 'absolute',
          bottom: 25,
          width: '100%',
          alignItems: 'center',
        }}>
        <TouchableOpacity
          onPress={() => {
            verifikasiEmail();
          }}
          style={{
            backgroundColor: colors.primary,
            width: Dimensions.get('screen').width * 0.6,
            height: 40,
            borderRadius: 10,
          }}>
          <Text
            style={{
              color: colors.white,
              textAlign: 'center',
              marginTop: 10,
              fontFamily: 'Poppins-Regular',
              fontSize: RFValue(14),
            }}>
            Finish
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const mapStateToProps = state => {
  return state.dataAuth;
};

const mapDispatchToProps = {verifikasiOTPAction, verifikasiResendOTPAction};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(VerifikasiOTPScreen);

const styles = StyleSheet.create({
  // otp
  containerOTP: {
    alignItems: 'center',
  },
  otp: {
    width: '70%',
    height: 50,
    marginTop: 15,
  },
  codeInput: {
    width: 45,
    height: 56,
    borderRadius: 5,
    borderWidth: 1,
    color: colors.primary,
    borderColor: colors.gray6,
    // backgroundColor: colors.gray6
  },
  codeInputFalse: {
    width: 45,
    height: 56,
    borderRadius: 5,
    borderWidth: 1,
    color: colors.error,
    borderColor: colors.error,
    backgroundColor: colors.gray6,
  },
  hightLight: {
    borderColor: colors.primary,
  },
});
