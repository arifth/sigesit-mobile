import React, {useState, useEffect} from 'react';
import {View, Text, TouchableOpacity, StyleSheet, ScrollView, StatusBar} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import Icon from '@expo/vector-icons/Feather';
import BottomTabNav from '../../component/BottomTabNav';
import Toast from '../../component/Toast';
import {AttendanceSkeleton} from '../../component/ScreenSkeleton';
import colors from '../../styles/colors';
import moment from 'moment';

const WEEK_DAYS = ['S', 'S', 'R', 'K', 'J', 'S'];
const WEEK_DATES = [16, 17, 18, 19, 20, 21];
const TODAY_INDEX = 5; // Saturday = 21

const HISTORY = [
  {date: 'Kemarin', location: 'HQ Office', time: '09:00 - 17:45', status: 'hadir'},
  {date: '19 Okt 2023', location: 'Tidak ada log terdeteksi', time: '', status: 'alpa'},
];

const AttendanceNewScreen = ({navigation}: any) => {
  const [time, setTime] = useState(moment().format('HH:mm:ss'));
  const [isLoading, setIsLoading] = useState(true);
  const [checkinTime, setCheckinTime] = useState('');
  const [checkoutTime, setCheckoutTime] = useState('');
  const [toast, setToast] = useState({visible: false, type: 'success' as 'success' | 'error', message: ''});

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(moment().format('HH:mm:ss'));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCheckin = () => {
    const now = moment().format('HH:mm');
    setCheckinTime(now);
    setToast({visible: true, type: 'success', message: `Berhasil masuk pada ${now}`});
  };

  const handleCheckout = () => {
    if (!checkinTime) {
      setToast({visible: true, type: 'error', message: 'Anda belum melakukan presensi masuk'});
      return;
    }
    const now = moment().format('HH:mm');
    setCheckoutTime(now);
    setToast({visible: true, type: 'success', message: `Berhasil keluar pada ${now}`});
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.bgLight} />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Presensi Lapangan</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {isLoading ? <AttendanceSkeleton /> : (<>
        {/* Clock Card */}
        <View style={styles.clockCard}>
          <Text style={styles.clockText}>{time}</Text>
          <Text style={styles.dateText}>{moment().format('dddd, DD MMMM YYYY')}</Text>
        </View>

        {/* Map Preview */}
        <View style={styles.mapCard}>
          <View style={styles.mapPlaceholder}>
            <Icon name="map-pin" size={24} color={colors.navy} />
          </View>
          <View style={styles.locationRow}>
            <Icon name="navigation" size={14} color={colors.textSecondary} />
            <Text style={styles.locationText}>Di Lokasi Pelanggan: PT. Global Tech Solutions</Text>
          </View>
        </View>

        {/* Validation Badges */}
        <View style={styles.validationRow}>
          <View style={styles.validationItem}>
            <View style={styles.greenDot} />
            <Text style={styles.validationText}>Di Area Tugas</Text>
          </View>
          <View style={styles.validationItem}>
            <Icon name="check-circle" size={12} color={colors.textSecondary} />
            <Text style={styles.validationText}>Selfie Tervalidasi</Text>
          </View>
          <View style={styles.validationItem}>
            <Icon name="lock" size={12} color={colors.textSecondary} />
            <Text style={styles.validationText}>GPS Terkunci</Text>
          </View>
        </View>

        {/* Check In / Out Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.checkinButton} onPress={handleCheckin}>
            <Icon name="log-in" size={24} color={colors.white} />
            <Text style={styles.checkinText}>Masuk</Text>
            <Text style={styles.checkinTime}>{checkinTime || '--:--'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
            <Icon name="log-out" size={24} color={colors.textSecondary} />
            <Text style={styles.checkoutText}>Keluar</Text>
            <Text style={styles.checkoutTime}>{checkoutTime || '--:--'}</Text>
          </TouchableOpacity>
        </View>

        {/* History Section */}
        <View style={styles.historyCard}>
          <View style={styles.historyHeader}>
            <Text style={styles.historyTitle}>Riwayat Presensi</Text>
            <TouchableOpacity><Text style={styles.viewAllText}>Lihat Semua</Text></TouchableOpacity>
          </View>

          {/* Week Calendar */}
          <View style={styles.weekRow}>
            {WEEK_DAYS.map((day, i) => (
              <View key={i} style={styles.weekDayCol}>
                <Text style={styles.weekDayText}>{day}</Text>
                <View style={[styles.weekDateCircle, i === TODAY_INDEX && styles.weekDateToday]}>
                  <Text style={[styles.weekDateText, i === TODAY_INDEX && styles.weekDateTodayText]}>{WEEK_DATES[i]}</Text>
                </View>
                <View style={[styles.weekDot, i === 3 ? styles.weekDotRed : styles.weekDotGreen]} />
              </View>
            ))}
          </View>

          {/* History Items */}
          {HISTORY.map((item, i) => (
            <View key={i} style={styles.historyItem}>
              <Icon name={item.status === 'hadir' ? 'clock' : 'alert-triangle'} size={16} color={item.status === 'hadir' ? colors.textSecondary : colors.dangerNew} />
              <View style={styles.historyItemText}>
                <Text style={styles.historyItemDate}>{item.date}</Text>
                <Text style={styles.historyItemLocation}>{item.location}</Text>
              </View>
              {item.time ? <Text style={styles.historyItemTime}>{item.time}</Text> : null}
              <View style={[styles.statusBadge, item.status === 'hadir' ? styles.badgeHadir : styles.badgeAlpa]}>
                <Text style={[styles.statusBadgeText, item.status === 'hadir' ? styles.badgeHadirText : styles.badgeAlpaText]}>
                  {item.status === 'hadir' ? 'HADIR' : 'ALPA'}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Streak Card */}
        <View style={styles.streakCard}>
          <View>
            <Text style={styles.streakLabel}>REKOR KEHADIRAN</Text>
            <Text style={styles.streakNumber}>1</Text>
            <Text style={styles.streakDesc}>Hari Berturut-turut</Text>
          </View>
          <Icon name="award" size={32} color={'rgba(255,255,255,0.3)'} />
        </View>
        </>)}
      </ScrollView>

      <BottomTabNav activeTab="attendance" onTabPress={(tab) => {
        if (tab === 'task') navigation.navigate('Home');
        if (tab === 'leaderboard') navigation.navigate('Leaderboard');
        if (tab === 'profile') navigation.navigate('ProfileNew');
      }} />

      <Toast
        visible={toast.visible}
        type={toast.type}
        message={toast.message}
        onHide={() => setToast({...toast, visible: false})}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.bgLight},
  header: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12},
  headerTitle: {fontSize: RFValue(18), fontFamily: 'Poppins-SemiBold', color: colors.textPrimary},
  scrollContent: {paddingHorizontal: 16, paddingBottom: 80},
  clockCard: {backgroundColor: colors.white, borderRadius: 12, padding: 20, alignItems: 'center', marginBottom: 12},
  clockText: {fontSize: RFValue(32), fontFamily: 'Poppins-SemiBold', color: colors.textPrimary},
  dateText: {fontSize: RFValue(12), fontFamily: 'Poppins-Regular', color: colors.textSecondary, marginTop: 4},
  mapCard: {backgroundColor: colors.white, borderRadius: 12, overflow: 'hidden', marginBottom: 12},
  mapPlaceholder: {height: 100, backgroundColor: '#E2E8F0', alignItems: 'center', justifyContent: 'center'},
  locationRow: {flexDirection: 'row', alignItems: 'center', padding: 12},
  locationText: {fontSize: RFValue(11), fontFamily: 'Poppins-Regular', color: colors.textPrimary, marginLeft: 8, flex: 1},
  validationRow: {flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16},
  validationItem: {flexDirection: 'row', alignItems: 'center'},
  greenDot: {width: 8, height: 8, borderRadius: 4, backgroundColor: colors.successNew, marginRight: 4},
  validationText: {fontSize: RFValue(9), fontFamily: 'Poppins-Regular', color: colors.textSecondary, marginLeft: 4},
  buttonRow: {flexDirection: 'row', gap: 12, marginBottom: 16},
  checkinButton: {flex: 1, backgroundColor: colors.navy, borderRadius: 12, padding: 16, alignItems: 'center'},
  checkinText: {fontSize: RFValue(14), fontFamily: 'Poppins-SemiBold', color: colors.white, marginTop: 8},
  checkinTime: {fontSize: RFValue(10), fontFamily: 'Poppins-Regular', color: 'rgba(255,255,255,0.6)', marginTop: 4},
  checkoutButton: {flex: 1, backgroundColor: colors.white, borderRadius: 12, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: '#E2E8F0'},
  checkoutText: {fontSize: RFValue(14), fontFamily: 'Poppins-SemiBold', color: colors.textPrimary, marginTop: 8},
  checkoutTime: {fontSize: RFValue(10), fontFamily: 'Poppins-Regular', color: colors.textSecondary, marginTop: 4},
  historyCard: {backgroundColor: colors.white, borderRadius: 12, padding: 16, marginBottom: 16},
  historyHeader: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16},
  historyTitle: {fontSize: RFValue(14), fontFamily: 'Poppins-SemiBold', color: colors.textPrimary},
  viewAllText: {fontSize: RFValue(11), fontFamily: 'Poppins-Regular', color: colors.accent},
  weekRow: {flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16},
  weekDayCol: {alignItems: 'center'},
  weekDayText: {fontSize: RFValue(9), fontFamily: 'Poppins-Regular', color: colors.textSecondary, marginBottom: 6},
  weekDateCircle: {width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center'},
  weekDateToday: {backgroundColor: colors.navy},
  weekDateText: {fontSize: RFValue(11), fontFamily: 'Poppins-SemiBold', color: colors.textPrimary},
  weekDateTodayText: {color: colors.white},
  weekDot: {width: 6, height: 6, borderRadius: 3, marginTop: 4},
  weekDotGreen: {backgroundColor: colors.successNew},
  weekDotRed: {backgroundColor: colors.dangerNew},
  historyItem: {flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderTopWidth: 1, borderTopColor: '#F1F5F9'},
  historyItemText: {flex: 1, marginLeft: 10},
  historyItemDate: {fontSize: RFValue(12), fontFamily: 'Poppins-SemiBold', color: colors.textPrimary},
  historyItemLocation: {fontSize: RFValue(10), fontFamily: 'Poppins-Regular', color: colors.textSecondary},
  historyItemTime: {fontSize: RFValue(9), fontFamily: 'Poppins-Regular', color: colors.textSecondary, marginRight: 8},
  statusBadge: {paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10},
  badgeHadir: {backgroundColor: '#D1FAE5'},
  badgeAlpa: {backgroundColor: '#FEE2E2'},
  statusBadgeText: {fontSize: RFValue(8), fontFamily: 'Poppins-SemiBold'},
  badgeHadirText: {color: '#059669'},
  badgeAlpaText: {color: '#DC2626'},
  streakCard: {backgroundColor: colors.navy, borderRadius: 12, padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  streakLabel: {fontSize: RFValue(8), fontFamily: 'Poppins-Regular', color: 'rgba(255,255,255,0.7)', letterSpacing: 1},
  streakNumber: {fontSize: RFValue(28), fontFamily: 'Poppins-SemiBold', color: colors.white},
  streakDesc: {fontSize: RFValue(11), fontFamily: 'Poppins-Regular', color: 'rgba(255,255,255,0.8)'},
});

export default AttendanceNewScreen;
