import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import colors from '../../styles/colors';

interface InfoCardProps {
  label: string;
  value: string;
  subValue?: string;
  subValueColor?: string;
  valueSize?: 'normal' | 'large';
}

const InfoCard: React.FC<InfoCardProps> = ({
  label,
  value,
  subValue,
  subValueColor,
  valueSize = 'normal',
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Text
        style={[
          styles.value,
          valueSize === 'large' && styles.valueLarge,
        ]}>
        {value}
      </Text>
      {subValue ? (
        <Text
          style={[
            styles.subValue,
            {color: subValueColor || colors.textSecondary},
          ]}>
          {subValue}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.bgLight,
    borderRadius: 8,
    padding: 12,
  },
  label: {
    fontSize: RFValue(9),
    fontFamily: 'Poppins-Regular',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  value: {
    fontSize: RFValue(12),
    fontFamily: 'Poppins-SemiBold',
    color: colors.textPrimary,
  },
  valueLarge: {
    fontSize: RFValue(20),
  },
  subValue: {
    fontSize: RFValue(9),
    fontFamily: 'Poppins-Regular',
    marginTop: 2,
  },
});

export default InfoCard;
