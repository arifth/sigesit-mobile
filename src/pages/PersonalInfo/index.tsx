import React from 'react';
import {View, Text, StyleSheet, ScrollView, StatusBar, TouchableOpacity, Linking} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import Icon from '@expo/vector-icons/Feather';
import colors from '../../styles/colors';

const PERSONAL_DATA = {
  fullName: 'Andi Saputra',
  email: 'andi.saputra@sigesit.com',
  phone: '+62 812-3456-7890',
  address: 'Jl. Sudirman No. 45, Jakarta Pusat, DKI Jakarta 10220',
  department: 'Technical Service',
  status: 'Aktif',
  joinDate: '12 Jan 2022',
  lastUpdated: '24 Okt 2023, 14:30',
};

const PersonalInfoScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.bgLight} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Personal Info Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Icon name="user" size={18} color={colors.accent} />
            <Text style={styles.cardTitle}>INFORMASI PRIBADI</Text>
          </View>

          {/* Nama Lengkap */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Nama Lengkap</Text>
            <Text style={styles.fieldValue}>{PERSONAL_DATA.fullName}</Text>
          </View>
          <View style={styles.fieldDivider} />

          {/* Email */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Email</Text>
            <View style={styles.fieldRow}>
              <Text style={styles.fieldValue}>{PERSONAL_DATA.email}</Text>
              <TouchableOpacity onPress={() => Linking.openURL(`mailto:${PERSONAL_DATA.email}`)}>
                <Icon name="mail" size={18} color={colors.accent} />
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.fieldDivider} />

          {/* No. Telepon */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>No. Telepon</Text>
            <View style={styles.fieldRow}>
              <Text style={styles.fieldValue}>{PERSONAL_DATA.phone}</Text>
              <TouchableOpacity onPress={() => Linking.openURL(`tel:${PERSONAL_DATA.phone}`)}>
                <Icon name="phone" size={18} color={colors.accent} />
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.fieldDivider} />

          {/* Alamat */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Alamat</Text>
            <Text style={styles.fieldValue}>{PERSONAL_DATA.address}</Text>
          </View>
        </View>

        {/* Detail Pekerjaan Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Icon name="briefcase" size={18} color={colors.accent} />
            <Text style={styles.cardTitle}>DETAIL PEKERJAAN</Text>
          </View>

          {/* Departemen + Status row */}
          <View style={styles.twoColRow}>
            <View style={styles.colLeft}>
              <Text style={styles.fieldLabel}>Departemen</Text>
              <Text style={styles.fieldValue}>{PERSONAL_DATA.department}</Text>
            </View>
            <View style={styles.colDivider} />
            <View style={styles.colRight}>
              <Text style={styles.fieldLabel}>Status</Text>
              <View style={styles.statusRow}>
                <View style={styles.statusDot} />
                <Text style={styles.fieldValue}>{PERSONAL_DATA.status}</Text>
              </View>
            </View>
          </View>
          <View style={styles.fieldDivider} />

          {/* Tanggal Bergabung */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Tanggal Bergabung</Text>
            <Text style={styles.fieldValue}>{PERSONAL_DATA.joinDate}</Text>
          </View>
        </View>

        {/* Back Button */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={18} color={colors.white} />
          <Text style={styles.backButtonText}>Kembali ke Profil</Text>
        </TouchableOpacity>

        {/* Last Updated */}
        <Text style={styles.lastUpdated}>Terakhir diperbarui: {PERSONAL_DATA.lastUpdated}</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.bgLight},
  scrollContent: {padding: 16, paddingBottom: 40},
  card: {backgroundColor: colors.white, borderRadius: 12, padding: 16, marginBottom: 16},
  cardHeader: {flexDirection: 'row', alignItems: 'center', marginBottom: 16},
  cardTitle: {fontSize: RFValue(11), fontFamily: 'Poppins-SemiBold', color: colors.accent, marginLeft: 8, letterSpacing: 0.5},
  fieldGroup: {paddingVertical: 10},
  fieldLabel: {fontSize: RFValue(10), fontFamily: 'Poppins-Regular', color: colors.textSecondary, marginBottom: 4},
  fieldValue: {fontSize: RFValue(14), fontFamily: 'Poppins-SemiBold', color: colors.textPrimary},
  fieldRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  fieldDivider: {height: 1, backgroundColor: '#F1F5F9'},
  twoColRow: {flexDirection: 'row', paddingVertical: 10},
  colLeft: {flex: 1},
  colDivider: {width: 1, backgroundColor: '#F1F5F9', marginHorizontal: 16},
  colRight: {flex: 1},
  statusRow: {flexDirection: 'row', alignItems: 'center'},
  statusDot: {width: 8, height: 8, borderRadius: 4, backgroundColor: colors.successNew, marginRight: 6},
  backButton: {backgroundColor: colors.navy, borderRadius: 12, paddingVertical: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 16},
  backButtonText: {fontSize: RFValue(14), fontFamily: 'Poppins-SemiBold', color: colors.white, marginLeft: 8},
  lastUpdated: {fontSize: RFValue(10), fontFamily: 'Poppins-Regular', color: colors.textSecondary, textAlign: 'center', marginTop: 12},
});

export default PersonalInfoScreen;
