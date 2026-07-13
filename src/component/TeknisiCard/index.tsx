import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image, Linking} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import Icon from 'react-native-vector-icons/Feather';
import colors from '../../styles/colors';

interface TeknisiCardProps {
  name: string;
  rating: number;
  role: string;
  phone: string;
  avatarUri?: string;
  onCallPress?: () => void;
}

const TeknisiCard: React.FC<TeknisiCardProps> = ({
  name,
  rating,
  role,
  phone,
  avatarUri,
  onCallPress,
}) => {
  const handleCallPress = () => {
    if (onCallPress) {
      onCallPress();
    } else {
      Linking.openURL(`tel:${phone}`);
    }
  };

  return (
    <View style={styles.container}>
      {/* Avatar */}
      <View style={styles.avatar}>
        {avatarUri ? (
          <Image source={{uri: avatarUri}} style={styles.avatarImage} />
        ) : (
          <Icon name="user" size={20} color={colors.textSecondary} />
        )}
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <View style={styles.ratingRow}>
          <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
          <Icon name="star" size={12} color={colors.yellow} />
          <Text style={styles.roleText}> · {role}</Text>
        </View>
      </View>

      {/* Phone button - only show if phone provided */}
      {phone ? (
        <TouchableOpacity
          style={styles.phoneButton}
          onPress={handleCallPress}
          accessibilityLabel="Call technician"
          accessibilityRole="button">
          <Icon name="phone" size={18} color={colors.accent} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.gray5,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: RFValue(13),
    fontFamily: 'Poppins-SemiBold',
    color: colors.textPrimary,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  ratingText: {
    fontSize: RFValue(11),
    fontFamily: 'Poppins-Regular',
    color: colors.textPrimary,
    marginRight: 3,
  },
  roleText: {
    fontSize: RFValue(11),
    fontFamily: 'Poppins-Regular',
    color: colors.textSecondary,
  },
  phoneButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default TeknisiCard;
