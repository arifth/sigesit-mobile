import React, {useEffect, useRef} from 'react';
import {View, Text, Animated, StyleSheet, StatusBar} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import colors from '../../styles/colors';

const SplashScreen = ({navigation}: any) => {
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }).start(() => {
        navigation.replace('LoginNew');
      });
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Animated.View style={[styles.container, {opacity: fadeAnim}]}>
      <StatusBar barStyle="light-content" backgroundColor={colors.splashBg} />

      <View style={styles.content}>
        {/* Logo placeholder */}
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>SIGESIT</Text>
        </View>

        {/* Title */}
        <Text style={styles.title}>SIGESIT</Text>

        {/* Subtitle */}
        <Text style={styles.subtitle}>
          Sistem Informasi Gangguan Kerusakan{'\n'}Mesin Fotocopy Terpadu
        </Text>

        {/* Separator + Loading */}
        <View style={styles.loadingSection}>
          <View style={styles.separator} />
          <Text style={styles.loadingText}>S I S T E M   M E M U A T</Text>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerLine} />
        <Text style={styles.footerText}>LAYANAN SERVIS DIGITAL</Text>
        <View style={styles.footerLine} />
      </View>
    </Animated.View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.splashBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 24,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  logoText: {
    fontFamily: 'Poppins-Bold',
    fontSize: RFValue(18),
    color: colors.accent,
  },
  title: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: RFValue(28),
    color: colors.white,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Poppins-Regular',
    fontSize: RFValue(12),
    color: colors.splashSubtitle,
    textAlign: 'center',
    lineHeight: RFValue(18),
    marginBottom: 32,
  },
  loadingSection: {
    alignItems: 'center',
    marginTop: 16,
  },
  separator: {
    width: 40,
    height: 1,
    backgroundColor: colors.textLight,
    marginBottom: 16,
  },
  loadingText: {
    fontFamily: 'Poppins-Regular',
    fontSize: RFValue(9),
    color: colors.splashSubtitle,
    letterSpacing: 2,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 40,
  },
  footerLine: {
    width: 20,
    height: 1,
    backgroundColor: colors.textLight,
  },
  footerText: {
    fontFamily: 'Poppins-Regular',
    fontSize: RFValue(9),
    color: colors.splashSubtitle,
    marginHorizontal: 10,
    letterSpacing: 1,
  },
});
