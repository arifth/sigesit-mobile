import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, ScrollView, StatusBar, Alert} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import Icon from '@expo/vector-icons/Feather';
import BottomTabNav from '../../component/BottomTabNav';
import colors from '../../styles/colors';

interface MenuItem {
  icon: string;
  iconBg: string;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  isDestructive?: boolean;
}

const MENU_ITEMS: MenuItem[] = [
  {icon: 'user', iconBg: colors.accent, title: 'Informasi Pribadi', subtitle: 'Email, telepon, dan alamat'},
];

const ProfileNewScreen = ({navigation}: any) => {
  const handleMenuPress = (index: number) => {
    if (index === 0) navigation.navigate('PersonalInfo');
  };

  const handleLogout = () => {
    Alert.alert('Konfirmasi', 'Apakah Anda yakin ingin keluar?', [
      {text: 'Batal', style: 'cancel'},
      {text: 'Keluar', style: 'destructive', onPress: () => navigation.replace('LoginNew')},
    ]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.bgLight} />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profil Saya</Text>
      </View>
      <View style={styles.headerDivider} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Icon name="user" size={36} color={colors.textSecondary} />
            </View>
            <View style={styles.editBadge}>
              <Icon name="edit-2" size={12} color={colors.white} />
            </View>
          </View>
          <Text style={styles.profileName}>Andi Saputra</Text>
          <Text style={styles.profileRole}>Teknisi Senior</Text>
          <View style={styles.badgeRow}>
            <View style={styles.badgeOutlined}><Text style={styles.badgeOutlinedText}>ID: TP-8842</Text></View>
            <View style={styles.badgeActive}><Text style={styles.badgeActiveText}>Aktif</Text></View>
          </View>
        </View>

        {/* Account Settings */}
        <Text style={styles.sectionLabel}>PENGATURAN AKUN</Text>
        <View style={styles.menuCard}>
          {MENU_ITEMS.map((item, index) => (
            <TouchableOpacity key={index} style={[styles.menuItem, index < MENU_ITEMS.length - 1 && styles.menuItemBorder]} onPress={() => handleMenuPress(index)}>
              <View style={[styles.menuIcon, {backgroundColor: item.iconBg + '15'}]}>
                <Icon name={item.icon} size={18} color={item.iconBg} />
              </View>
              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                {item.subtitle && <Text style={styles.menuSubtitle}>{item.subtitle}</Text>}
              </View>
              <Icon name="chevron-right" size={18} color={colors.gray4} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Support */}
        <Text style={styles.sectionLabel}>DUKUNGAN</Text>
        <View style={styles.menuCard}>
          <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
            <View style={[styles.menuIcon, {backgroundColor: '#FEE2E2'}]}>
              <Icon name="log-out" size={18} color={colors.dangerNew} />
            </View>
            <View style={styles.menuText}>
              <Text style={[styles.menuTitle, {color: colors.dangerNew}]}>Keluar</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Version */}
        <Text style={styles.versionText}>SIGESIT v1.0.0</Text>
      </ScrollView>

      <BottomTabNav activeTab="profile" onTabPress={(tab) => {
        if (tab === 'task') navigation.navigate('Home');
        if (tab === 'attendance') navigation.navigate('AttendanceNew');
        if (tab === 'leaderboard') navigation.navigate('Leaderboard');
      }} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.bgLight},
  header: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12},
  headerTitle: {fontSize: RFValue(18), fontFamily: 'Poppins-SemiBold', color: colors.textPrimary},
  headerDivider: {height: 1, backgroundColor: '#E2E8F0'},
  scrollContent: {paddingBottom: 80},
  profileCard: {alignItems: 'center', paddingVertical: 24},
  avatarContainer: {position: 'relative', marginBottom: 12},
  avatar: {width: 80, height: 80, borderRadius: 40, backgroundColor: colors.gray5, alignItems: 'center', justifyContent: 'center'},
  editBadge: {position: 'absolute', bottom: 0, right: 0, width: 26, height: 26, borderRadius: 13, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.white},
  profileName: {fontSize: RFValue(16), fontFamily: 'Poppins-SemiBold', color: colors.textPrimary},
  profileRole: {fontSize: RFValue(12), fontFamily: 'Poppins-Regular', color: colors.textSecondary, marginTop: 2},
  badgeRow: {flexDirection: 'row', marginTop: 12, gap: 8},
  badgeOutlined: {paddingHorizontal: 12, paddingVertical: 4, borderRadius: 16, borderWidth: 1.5, borderColor: colors.navy},
  badgeOutlinedText: {fontSize: RFValue(10), fontFamily: 'Poppins-SemiBold', color: colors.navy},
  badgeActive: {paddingHorizontal: 12, paddingVertical: 4, borderRadius: 16, borderWidth: 1.5, borderColor: colors.accent},
  badgeActiveText: {fontSize: RFValue(10), fontFamily: 'Poppins-SemiBold', color: colors.accent},
  sectionLabel: {fontSize: RFValue(9), fontFamily: 'Poppins-SemiBold', color: colors.textSecondary, letterSpacing: 0.5, paddingHorizontal: 16, marginTop: 16, marginBottom: 8},
  menuCard: {backgroundColor: colors.white, marginHorizontal: 16, borderRadius: 12, overflow: 'hidden'},
  menuItem: {flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14},
  menuItemBorder: {borderBottomWidth: 1, borderBottomColor: '#F1F5F9'},
  menuIcon: {width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginRight: 12},
  menuText: {flex: 1},
  menuTitle: {fontSize: RFValue(13), fontFamily: 'Poppins-Regular', color: colors.textPrimary},
  menuSubtitle: {fontSize: RFValue(10), fontFamily: 'Poppins-Regular', color: colors.textSecondary, marginTop: 1},
  versionText: {fontSize: RFValue(10), fontFamily: 'Poppins-Regular', color: colors.textSecondary, textAlign: 'center', marginTop: 24},
});

export default ProfileNewScreen;
