import React, {useState, useEffect, useCallback} from 'react';
import {View, Text, StyleSheet, Animated} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import Icon from '@expo/vector-icons/Feather';
import colors from '../../styles/colors';

type ToastType = 'success' | 'error';

interface ToastProps {
  visible: boolean;
  type: ToastType;
  message: string;
  duration?: number;
  onHide?: () => void;
}

const Toast: React.FC<ToastProps> = ({visible, type, message, duration = 3000, onHide}) => {
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    if (visible) {
      Animated.timing(fadeAnim, {toValue: 1, duration: 300, useNativeDriver: true}).start();
      const timer = setTimeout(() => {
        Animated.timing(fadeAnim, {toValue: 0, duration: 300, useNativeDriver: true}).start(() => {
          onHide?.();
        });
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [visible]);

  if (!visible) return null;

  const isSuccess = type === 'success';
  const bgColor = isSuccess ? '#D1FAE5' : '#FEE2E2';
  const borderColor = isSuccess ? colors.successNew : colors.dangerNew;
  const iconName = isSuccess ? 'check-circle' : 'alert-circle';
  const iconColor = isSuccess ? colors.successNew : colors.dangerNew;
  const textColor = isSuccess ? '#065F46' : '#991B1B';

  return (
    <Animated.View style={[styles.container, {opacity: fadeAnim, backgroundColor: bgColor}]}>
      <Icon name={iconName} size={20} color={iconColor} />
      <Text style={[styles.message, {color: textColor}]}>{message}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 10,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 4,
    zIndex: 9999,
  },
  message: {
    fontSize: RFValue(12),
    fontFamily: 'Poppins-Regular',
    marginLeft: 10,
    flex: 1,
  },
});

export default Toast;
