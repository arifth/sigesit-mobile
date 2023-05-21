import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  Animated,
  TouchableOpacity,
} from 'react-native';
import colors from '../../styles/colors';

const Splashscreen = ({navigation}) => {
  // const fadeIn = useRef(new Animated.Value(0)).current

  // useEffect(() => {
  //     Animated.timing(fadeIn, {
  //         toValue: 1,
  //         duration: 3000,
  //         useNativeDriver: false
  //     }).start()
  // }, [fadeIn])

  return (
    <View style={styles.container}>
      <View style={styles.viewBg}>
        <View style={styles.image}>
          <Image
            source={require('../../assets/images/bg.png')}
            style={{width: 190, height: 190}}
            resizeMode="contain"
          />
        </View>
      </View>

      <View style={styles.desc}>
        <Text
          style={{
            color: colors.black,
            fontFamily: 'Poppins-SemiBold',
            fontSize: 40,
          }}>
          SIGESIT
        </Text>
        {/* <TouchableOpacity onPress={() => {
                navigation.navigate('Login')
            }}>
                <Image source={require('../../assets/icons/arrow.png')} style={{ width: 40, height: 40, marginTop: 15 }} />
            </TouchableOpacity> */}
      </View>
    </View>
  );
};

export default Splashscreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  viewBg: {
    backgroundColor: colors.primary,
    height: Dimensions.get('screen').height * 0.5,
    borderBottomEndRadius: 35,
    borderBottomStartRadius: 35,
  },
  image: {
    alignItems: 'center',
    marginTop: Dimensions.get('window').height * 0.15,
  },
  desc: {
    alignItems: 'center',
    backgroundColor: colors.white,
    marginTop: Dimensions.get('screen').height * 0.12,
  },
});
