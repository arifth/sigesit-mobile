// import library
import React from 'react';
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
// import styles
import colors from '../../styles/colors';
import Icons from 'react-native-vector-icons/Feather';

// main function
const FormInputPrimaryComp = ({
  title,
  editable,
  iconRight,
  onRight,
  placeholder,
  status,
  secureTextEntry,
  value,
  onChangeText,
  keyboardType,
  onPress,
  titleRight,
  title1,
}) => {
  // main return
  return (
    <>
      <View style={styles.titleWrapper}>
        <Text style={styles.titleform}>{title}</Text>
        <TouchableOpacity onPress={onPress}>
          <Text
            style={[
              styles.titleform,
              {marginRight: 20, color: colors.primary},
            ]}>
            {titleRight}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.form}>
        <View
          style={status == true ? styles.cardformtrue : styles.cardformfalse}>
          <TextInput
            value={value}
            onChangeText={onChangeText}
            keyboardType={keyboardType}
            placeholder={placeholder}
            editable={editable}
            placeholderTextColor={colors.black}
            style={styles.txtinput}
            allowFontScaling={false}
            secureTextEntry={secureTextEntry}
          />
          {iconRight == undefined ? null : (
            <TouchableOpacity onPress={onRight}>
              <Icons source={iconRight} style={styles.iconright} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </>
  );
};

export default FormInputPrimaryComp;

// styles
const styles = StyleSheet.create({
  // form
  form: {
    marginVertical: 8,
    alignItems: 'center',
  },
  titleWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  titleform: {
    fontFamily: 'Poppins-Regular',
    color: colors.black,
    fontSize: 14,
    marginLeft: 15,
    marginTop: 15,
  },
  containerIcon: {
    backgroundColor:
      'linear-gradient(0deg, rgba(47, 128, 237, 0.1), rgba(47, 128, 237, 0.1))',
    height: 48,
    width: 48,
    // borderRadius: 10,
    borderTopStartRadius: 10,
    borderBottomStartRadius: 10,
  },
  cardformtrue: {
    width: Dimensions.get('screen').width * 0.9,
    height: 48,
    backgroundColor: colors.white,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    // paddingHorizontal: 16,
    // marginTop: 5,
    borderWidth: 1,
    borderColor: colors.container,
  },
  cardformfalse: {
    width: Dimensions.get('screen').width * 0.9,
    height: 48,
    // backgroundColor: colors.errorContainer,
    borderWidth: 1,
    // borderColor: colors.error,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    // paddingHorizontal: 16,
    // marginTop: 5
  },
  iconform: {
    width: 24,
    height: 24,
    // marginRight: 8
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 10,
  },
  iconright: {
    width: 24,
    height: 24,
    marginLeft: 8,
  },
  txtinput: {
    fontFamily: 'Inter-Regular',
    color: colors.black,
    fontSize: 12,
    flex: 1,
  },
});
