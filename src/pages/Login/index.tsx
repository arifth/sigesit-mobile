import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import Icon from 'react-native-vector-icons/Feather';
import colors from '../../styles/colors';

const LoginScreen = ({navigation}: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);

  const handleLogin = () => {
    // TODO: Connect to API - POST /v1/login with email + password
    // For now, just navigate to Home
    navigation.replace('Home');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="light-content" backgroundColor={colors.splashBg} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled">
        {/* Top Section - Dark */}
        <View style={styles.topSection}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>SIGESIT</Text>
          </View>
          <Text style={styles.brandText}>SIGESIT</Text>
        </View>

        {/* Bottom Section - White Card */}
        <View style={styles.card}>
          <Text style={styles.title}>Akses Layanan</Text>
          <Text style={styles.subtitle}>
            Masuk untuk mengelola alur perbaikan.
          </Text>

          {/* Email */}
          <Text style={styles.inputLabel}>ALAMAT EMAIL</Text>
          <View style={styles.inputContainer}>
            <Icon
              name="mail"
              size={18}
              color={colors.textSecondary}
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="teknisi@sigesit.com"
              placeholderTextColor={colors.textSecondary}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Password */}
          <View style={styles.passwordLabelRow}>
            <Text style={styles.inputLabel}>KATA SANDI</Text>
            <TouchableOpacity>
              <Text style={styles.forgotText}>Lupa?</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.inputContainer}>
            <Icon
              name="lock"
              size={18}
              color={colors.textSecondary}
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor={colors.textSecondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}>
              <Icon
                name={showPassword ? 'eye' : 'eye-off'}
                size={18}
                color={colors.textSecondary}
              />
            </TouchableOpacity>
          </View>

          {/* Keep logged in */}
          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setKeepLoggedIn(!keepLoggedIn)}>
            <View
              style={[
                styles.checkbox,
                keepLoggedIn && styles.checkboxChecked,
              ]}>
              {keepLoggedIn && (
                <Icon name="check" size={12} color={colors.white} />
              )}
            </View>
            <Text style={styles.checkboxText}>Tetap masuk</Text>
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleLogin}
            activeOpacity={0.8}>
            <Text style={styles.loginButtonText}>MASUK KE PORTAL</Text>
            <Icon
              name="arrow-right"
              size={18}
              color={colors.white}
              style={styles.loginButtonIcon}
            />
          </TouchableOpacity>

          {/* Footer */}
          <Text style={styles.footerText}>KHUSUS TIM LAPANGAN</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.splashBg,
  },
  scrollContent: {
    flexGrow: 1,
  },
  topSection: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 30,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 16,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  logoText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: RFValue(14),
    color: colors.accent,
  },
  brandText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: RFValue(18),
    color: colors.accent,
  },
  card: {
    flex: 1,
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
  },
  title: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: RFValue(22),
    color: colors.textPrimary,
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: 'Poppins-Regular',
    fontSize: RFValue(12),
    color: colors.textSecondary,
    marginBottom: 24,
  },
  inputLabel: {
    fontFamily: 'Poppins-Regular',
    fontSize: RFValue(9),
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  passwordLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  forgotText: {
    fontFamily: 'Poppins-Regular',
    fontSize: RFValue(11),
    color: colors.accent,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 16,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontFamily: 'Poppins-Regular',
    fontSize: RFValue(13),
    color: colors.textPrimary,
    padding: 0,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  checkboxChecked: {
    backgroundColor: colors.navy,
    borderColor: colors.navy,
  },
  checkboxText: {
    fontFamily: 'Poppins-Regular',
    fontSize: RFValue(12),
    color: colors.textSecondary,
  },
  loginButton: {
    backgroundColor: colors.navy,
    borderRadius: 10,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  loginButtonText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: RFValue(13),
    color: colors.white,
    letterSpacing: 0.5,
  },
  loginButtonIcon: {
    marginLeft: 8,
  },
  footerText: {
    fontFamily: 'Poppins-Regular',
    fontSize: RFValue(10),
    color: colors.textSecondary,
    textAlign: 'center',
    letterSpacing: 1,
  },
});

export default LoginScreen;
