import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  Pressable,
} from 'react-native';
import colors from '../../styles/colors';
import {RFValue} from 'react-native-responsive-fontsize';

const BaseButton = ({
  title,
  onPress,
  type = 'primary',
  disabled,
  isLoading,
}) => {
  const getBackgroundColor = variant => {
    switch (variant) {
      case 'secondary':
        return colors.primary;
      default:
        return colors.primary;
    }
  };

  console.log('loading kah', isLoading);
  return (
    <Pressable
      disabled={disabled}
      style={{
        backgroundColor: isLoading ? colors.disabled : getBackgroundColor(type),
        width: Dimensions.get('screen').width * 0.8,
        borderRadius: 5,
      }}
      onPress={onPress}>
      <View
        style={{
          alignItems: 'center',
          marginTop: 8,
          marginBottom: 10,
        }}>
        <Text
          style={{
            color:
              type === 'primary' && !isLoading ? colors.white : colors.black,
            fontFamily: 'Poppins-Regular',
            fontSize: RFValue(14),
            marginTop: 5,
          }}>
          {title}
        </Text>
      </View>
    </Pressable>
  );
};

export default BaseButton;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: 15,
  },
  button: {
    backgroundColor: colors.primary,
    width: Dimensions.get('screen').width * 0.9,
    height: 48,
    borderRadius: 10,
  },
  textButton: {
    color: colors.white,
    textAlign: 'center',
    marginTop: 15,
    fontFamily: 'Poppins-Regular',
  },
});
