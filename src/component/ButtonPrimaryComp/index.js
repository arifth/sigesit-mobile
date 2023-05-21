import React from 'react';
import {View, Text, TouchableOpacity, Dimensions} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import colors from '../../styles/colors';

const ButtonPrimaryComp = ({title, onPress, disabled}) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.white,
        paddingHorizontal: 10,
        paddingVertical: 10,
        elevation: 100,
      }}>
      <View style={{alignItems: 'center', marginTop: 15}}>
        <TouchableOpacity
          onPress={onPress}
          disabled={disabled}
          style={{
            backgroundColor: colors.primary,
            width: Dimensions.get('screen').width * 0.9,
            height: 48,
            borderRadius: 100,
          }}>
          <Text
            style={{
              textAlign: 'center',
              marginTop: 15,
              color: colors.white,
              fontFamily: 'Poppins-SemiBold',
              fontSize: RFValue(14),
            }}>
            {title}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ButtonPrimaryComp;
