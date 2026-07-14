import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, ScrollView, StatusBar} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import Icon from '@expo/vector-icons/Feather';
import BottomTabNav from '../../component/BottomTabNav';
import {LeaderboardSkeleton} from '../../component/ScreenSkeleton';
import colors from '../../styles/colors';

const TOP_3 = [
  {rank: 2, name: 'Budi Santoso', points: 2840, avatar: null},
  {rank: 1, name: 'Andi Wijaya', points: 3120, avatar: null},
  {rank: 3, name: 'Siti Aminah', points: 2610, avatar: null},
];

const RANKINGS = [
  {rank: 4, name: 'Rizky Pratama', role: 'SENIOR TECHNICIAN', points: 2450, avatar: null},
  {rank: 5, name: 'Eko Wahyudi', role: 'JUNIOR ENGINEER', points: 2320, avatar: null},
  {rank: 8, name: 'Saya (User)', role: 'TECHNICIAN', points: 1820, avatar: null, isCurrentUser: true},
];

const LeaderboardScreen = ({navigation}: any) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.navy} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {isLoading ? <LeaderboardSkeleton /> : (<>
        {/* Header Section - Navy */}
        <View style={styles.headerSection}>
          <Text style={styles.headerTitle}>Peringkat Teknisi</Text>
          <Text style={styles.headerSubtitle}>
            Performa terbaik berdasarkan penyelesaian tiket dan efisiensi kerja bulan ini.
          </Text>

          {/* Podium */}
          <View style={styles.podium}>
            {/* 2nd place */}
            <View style={styles.podiumItem}>
              <View style={styles.avatarSmall}>
                <Icon name="user" size={20} color={colors.textSecondary} />
                <View style={styles.rankBadgeSmall}>
                  <Text style={styles.rankBadgeText}>2</Text>
                </View>
              </View>
              <Text style={styles.podiumName}>{TOP_3[0].name.split(' ')[0]}</Text>
              <Text style={styles.podiumNameLast}>{TOP_3[0].name.split(' ')[1]}</Text>
              <View style={styles.pointsBoxSmall}>
                <Text style={styles.pointsText}>{TOP_3[0].points.toLocaleString()}</Text>
              </View>
            </View>

            {/* 1st place */}
            <View style={[styles.podiumItem, styles.podiumFirst]}>
              <Icon name="star" size={18} color="#F59E0B" style={styles.crownIcon} />
              <View style={styles.avatarLarge}>
                <Icon name="user" size={28} color={colors.textSecondary} />
                <View style={styles.rankBadgeLarge}>
                  <Text style={styles.rankBadgeText}>1</Text>
                </View>
              </View>
              <Text style={styles.podiumName}>{TOP_3[1].name.split(' ')[0]}</Text>
              <Text style={styles.podiumNameLast}>{TOP_3[1].name.split(' ')[1]}</Text>
              <View style={styles.pointsBoxLarge}>
                <Text style={styles.pointsTextLarge}>{TOP_3[1].points.toLocaleString()}</Text>
              </View>
            </View>

            {/* 3rd place */}
            <View style={styles.podiumItem}>
              <View style={styles.avatarSmall}>
                <Icon name="user" size={20} color={colors.textSecondary} />
                <View style={[styles.rankBadgeSmall, {backgroundColor: '#CD7F32'}]}>
                  <Text style={styles.rankBadgeText}>3</Text>
                </View>
              </View>
              <Text style={styles.podiumName}>{TOP_3[2].name.split(' ')[0]}</Text>
              <Text style={styles.podiumNameLast}>{TOP_3[2].name.split(' ')[1]}</Text>
              <View style={styles.pointsBoxSmall}>
                <Text style={styles.pointsText}>{TOP_3[2].points.toLocaleString()}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Rankings List */}
        <View style={styles.rankingsSection}>
          <View style={styles.rankingsHeader}>
            <Text style={styles.rankingsTitle}>DAFTAR PERINGKAT</Text>
            <View style={styles.updateBadge}>
              <Text style={styles.updateText}>Update: 12:00 PM</Text>
            </View>
          </View>

          {RANKINGS.map((item, index) => (
            <View
              key={index}
              style={[
                styles.rankCard,
                item.isCurrentUser && styles.rankCardHighlight,
              ]}>
              <Text style={[styles.rankNumber, item.isCurrentUser && styles.rankNumberHighlight]}>
                {item.rank}
              </Text>
              <View style={styles.rankAvatar}>
                <Icon name="user" size={18} color={colors.textSecondary} />
              </View>
              <View style={styles.rankInfo}>
                <Text style={[styles.rankName, item.isCurrentUser && styles.rankNameHighlight]}>
                  {item.name}
                </Text>
                <Text style={styles.rankRole}>{item.role}</Text>
              </View>
              <View style={styles.rankPoints}>
                <Text style={[styles.rankPointsNumber, item.isCurrentUser && styles.rankPointsHighlight]}>
                  {item.points.toLocaleString()}
                </Text>
                <Text style={styles.rankPointsLabel}>Poin</Text>
              </View>
            </View>
          ))}
        </View>
        </>)}
      </ScrollView>

      <BottomTabNav
        activeTab="leaderboard"
        onTabPress={tab => {
          if (tab === 'task') navigation.navigate('Home');
          if (tab === 'attendance') navigation.navigate('AttendanceNew');
          if (tab === 'profile') navigation.navigate('ProfileNew');
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.bgLight},
  scrollContent: {paddingBottom: 80},
  headerSection: {backgroundColor: colors.navy, paddingHorizontal: 20, paddingTop: 24, paddingBottom: 30, borderBottomLeftRadius: 24, borderBottomRightRadius: 24},
  headerTitle: {fontSize: RFValue(22), fontFamily: 'Poppins-SemiBold', color: colors.white},
  headerSubtitle: {fontSize: RFValue(11), fontFamily: 'Poppins-Regular', color: 'rgba(255,255,255,0.7)', marginTop: 4, marginBottom: 24},
  podium: {flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center'},
  podiumItem: {alignItems: 'center', flex: 1},
  podiumFirst: {marginBottom: 10},
  crownIcon: {marginBottom: 4},
  avatarSmall: {width: 56, height: 56, borderRadius: 28, backgroundColor: colors.gray5, alignItems: 'center', justifyContent: 'center', position: 'relative'},
  avatarLarge: {width: 72, height: 72, borderRadius: 36, backgroundColor: colors.gray5, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: colors.accent, position: 'relative'},
  rankBadgeSmall: {position: 'absolute', bottom: -4, left: '50%', marginLeft: -10, width: 20, height: 20, borderRadius: 10, backgroundColor: colors.textSecondary, alignItems: 'center', justifyContent: 'center'},
  rankBadgeLarge: {position: 'absolute', bottom: -4, left: '50%', marginLeft: -10, width: 20, height: 20, borderRadius: 10, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center'},
  rankBadgeText: {fontSize: RFValue(9), fontFamily: 'Poppins-SemiBold', color: colors.white},
  podiumName: {fontSize: RFValue(10), fontFamily: 'Poppins-Regular', color: colors.white, marginTop: 8},
  podiumNameLast: {fontSize: RFValue(10), fontFamily: 'Poppins-Regular', color: colors.white},
  pointsBoxSmall: {backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 4, marginTop: 6},
  pointsBoxLarge: {backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 8, paddingHorizontal: 14, paddingVertical: 6, marginTop: 6},
  pointsText: {fontSize: RFValue(12), fontFamily: 'Poppins-SemiBold', color: colors.white},
  pointsTextLarge: {fontSize: RFValue(14), fontFamily: 'Poppins-SemiBold', color: colors.white},
  rankingsSection: {paddingHorizontal: 16, marginTop: 20},
  rankingsHeader: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12},
  rankingsTitle: {fontSize: RFValue(12), fontFamily: 'Poppins-SemiBold', color: colors.textPrimary, letterSpacing: 0.5},
  updateBadge: {borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4},
  updateText: {fontSize: RFValue(9), fontFamily: 'Poppins-Regular', color: colors.textSecondary},
  rankCard: {flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: 12, padding: 14, marginBottom: 10},
  rankCardHighlight: {backgroundColor: colors.navy, borderWidth: 0},
  rankNumber: {fontSize: RFValue(14), fontFamily: 'Poppins-SemiBold', color: colors.textPrimary, width: 24},
  rankNumberHighlight: {color: colors.white},
  rankAvatar: {width: 40, height: 40, borderRadius: 20, backgroundColor: colors.gray5, alignItems: 'center', justifyContent: 'center', marginHorizontal: 10},
  rankInfo: {flex: 1},
  rankName: {fontSize: RFValue(13), fontFamily: 'Poppins-SemiBold', color: colors.textPrimary},
  rankNameHighlight: {color: colors.white},
  rankRole: {fontSize: RFValue(9), fontFamily: 'Poppins-Regular', color: colors.textSecondary, textTransform: 'uppercase'},
  rankPoints: {alignItems: 'flex-end'},
  rankPointsNumber: {fontSize: RFValue(14), fontFamily: 'Poppins-SemiBold', color: colors.textPrimary},
  rankPointsHighlight: {color: colors.white},
  rankPointsLabel: {fontSize: RFValue(9), fontFamily: 'Poppins-Regular', color: colors.textSecondary},
});

export default LeaderboardScreen;
