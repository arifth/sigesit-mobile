import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import Icon from 'react-native-vector-icons/Feather';
import moment from 'moment';
import TaskCard from '../../component/TaskCard';
import {TaskListSkeleton} from '../../component/TaskCardSkeleton';
import BottomTabNav from '../../component/BottomTabNav';
import colors from '../../styles/colors';

// Mock data for development
const MOCK_TASKS = [
  {
    id: '1',
    companyName: 'PT. Cahaya Abadi',
    address: 'Jl. Sudirman No. 45, Jakarta Pusat',
    status: 'waiting' as const,
    targetTime: '2.5h',
    remainingTime: '1.2h',
    isExceedingTarget: false,
    taskType: 'Perbaikan Mesin Fotokopi',
    errorCode: 'Error 301',
    estimatedArrival: '15 menit',
    remainingDistance: '1.2 km tersisa',
    machineName: 'Canon imageRUNNER 2625i',
    machineSerial: 'SN: 4410-A',
    teknisiName: 'Andi Saputra',
    teknisiRating: 4.8,
    teknisiRole: 'Teknisi Senior',
    teknisiPhone: '+6281234567890',
    progressStep: 1,
    originCoord: {latitude: -6.175, longitude: 106.827},
    destCoord: {latitude: -6.2, longitude: 106.845},
  },
  {
    id: '2',
    companyName: 'Digital Solutions Ltd',
    address: 'Kuningan City Tower 2, 12th Floor',
    status: 'pending' as const,
    targetTime: '2.5h',
    travelTime: '45 min',
    isExceedingTarget: true,
    taskType: 'Maintenance Printer',
    errorCode: 'Error 102',
    estimatedArrival: '30 menit',
    remainingDistance: '3.5 km tersisa',
    machineName: 'HP LaserJet Pro M404dn',
    machineSerial: 'SN: 7720-B',
    teknisiName: 'Budi Hartono',
    teknisiRating: 4.5,
    teknisiRole: 'Teknisi',
    teknisiPhone: '+6281234567891',
    progressStep: 0,
    originCoord: {latitude: -6.175, longitude: 106.827},
    destCoord: {latitude: -6.22, longitude: 106.85},
  },
  {
    id: '3',
    companyName: 'Global Logistics',
    address: 'Kawasan Industri Pulogadung Blok C',
    status: 'repeat' as const,
    targetTime: '3h',
    previousVisitInfo: 'Previous visit: 2 days ago',
    isExceedingTarget: false,
    taskType: 'Perbaikan Mesin Fotokopi',
    errorCode: 'Error 501',
    estimatedArrival: '12 menit',
    remainingDistance: '0.8 km tersisa',
    machineName: 'Ricoh MP C3004',
    machineSerial: 'SN: 8820-X',
    teknisiName: 'Andi Saputra',
    teknisiRating: 4.8,
    teknisiRole: 'Teknisi Senior',
    teknisiPhone: '+6281234567890',
    progressStep: 2,
    originCoord: {latitude: -6.175, longitude: 106.827},
    destCoord: {latitude: -6.19, longitude: 106.84},
  },
  {
    id: '4',
    companyName: 'Tech Hub Office',
    address: 'Gading Serpong, Tangerang',
    status: 'done' as const,
    targetTime: '2h',
    completedTime: '10:30 AM',
    responseTime: '1.8h',
    isExceedingTarget: false,
    taskType: 'Instalasi Printer Baru',
    estimatedArrival: '-',
    remainingDistance: '-',
    machineName: 'Epson L3210',
    machineSerial: 'SN: 3301-C',
    teknisiName: 'Andi Saputra',
    teknisiRating: 4.8,
    teknisiRole: 'Teknisi Senior',
    teknisiPhone: '+6281234567890',
    progressStep: 3,
    originCoord: {latitude: -6.175, longitude: 106.827},
    destCoord: {latitude: -6.21, longitude: 106.83},
  },
  {
    id: '5',
    companyName: 'CV. Mitra Jaya Bekasi',
    address: 'Jl. Ahmad Yani No. 88, Bekasi Selatan',
    status: 'waiting' as const,
    targetTime: '2h',
    remainingTime: '1.8h',
    isExceedingTarget: false,
    taskType: 'Maintenance Rutin',
    errorCode: '',
    estimatedArrival: '25 menit',
    remainingDistance: '5.2 km tersisa',
    machineName: 'Kyocera TASKalfa 2553ci',
    machineSerial: 'SN: 5501-D',
    teknisiName: 'Andi Saputra',
    teknisiRating: 4.8,
    teknisiRole: 'Teknisi Senior',
    teknisiPhone: '+6281234567890',
    progressStep: 0,
    originCoord: {latitude: -6.241, longitude: 106.833},
    destCoord: {latitude: -6.248, longitude: 106.992},
  },
  {
    id: '6',
    companyName: 'PT. Depok Digital Print',
    address: 'Jl. Margonda Raya No. 120, Depok',
    status: 'pending' as const,
    targetTime: '2.5h',
    travelTime: '35 min',
    isExceedingTarget: false,
    taskType: 'Perbaikan Paper Jam',
    errorCode: 'Error 201',
    estimatedArrival: '35 menit',
    remainingDistance: '8.1 km tersisa',
    machineName: 'Sharp MX-M5050',
    machineSerial: 'SN: 6602-E',
    teknisiName: 'Andi Saputra',
    teknisiRating: 4.8,
    teknisiRole: 'Teknisi Senior',
    teknisiPhone: '+6281234567890',
    progressStep: 1,
    originCoord: {latitude: -6.241, longitude: 106.833},
    destCoord: {latitude: -6.392, longitude: 106.822},
  },
  {
    id: '7',
    companyName: 'Kantor Notaris Bogor',
    address: 'Jl. Pajajaran No. 55, Bogor Tengah',
    status: 'repeat' as const,
    targetTime: '3h',
    previousVisitInfo: 'Kunjungan sebelumnya: 3 hari lalu',
    isExceedingTarget: false,
    taskType: 'Ganti Drum Unit',
    errorCode: 'Error 710',
    estimatedArrival: '50 menit',
    remainingDistance: '22 km tersisa',
    machineName: 'Brother MFC-L8900CDW',
    machineSerial: 'SN: 7703-F',
    teknisiName: 'Andi Saputra',
    teknisiRating: 4.8,
    teknisiRole: 'Teknisi Senior',
    teknisiPhone: '+6281234567890',
    progressStep: 2,
    originCoord: {latitude: -6.241, longitude: 106.833},
    destCoord: {latitude: -6.595, longitude: 106.816},
  },
];

const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour < 11) return 'Selamat Pagi';
  if (hour < 15) return 'Selamat Siang';
  if (hour < 18) return 'Selamat Sore';
  return 'Selamat Malam';
};

const HomeScreen = ({navigation}: any) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch delay
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.bgLight} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerRight}>
          <View style={styles.connectivityDot} />
        </View>
      </View>

      {/* Title */}
      <View style={styles.titleSection}>
        <Text style={styles.greeting}>{getGreeting()},</Text>
        <Text style={styles.nameText}>Andi Saputra</Text>
        <View style={styles.divider} />
        <Text style={styles.title}>Tugas Harian</Text>
        <Text style={styles.dateText}>
          {moment().format('dddd, DD MMM YYYY')}
        </Text>
      </View>

      {/* Task List */}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {isLoading ? (
          <TaskListSkeleton count={3} />
        ) : MOCK_TASKS.length === 0 ? (
          <Text style={styles.emptyText}>Tidak ada tugas hari ini</Text>
        ) : (
          MOCK_TASKS.map(task => (
            <TaskCard
              key={task.id}
              companyName={task.companyName}
              address={task.address}
              status={task.status}
              targetTime={task.targetTime}
              remainingTime={task.remainingTime}
              completedTime={task.completedTime}
              responseTime={task.responseTime}
              travelTime={task.travelTime}
              isExceedingTarget={task.isExceedingTarget}
              previousVisitInfo={task.previousVisitInfo}
              onActionPress={() => navigation.navigate('DetailTaskNew', {task})}
            />
          ))
        )}
      </ScrollView>

      {/* FAB - TODO: Show only for role 'teknisi' or 'admin' */}
      {/* Uncomment when RBAC is implemented:
      {(userRole === 'teknisi' || userRole === 'admin') && (
        <TouchableOpacity
          style={styles.fab}
          activeOpacity={0.8}
          accessibilityLabel="Input New Task"
          accessibilityRole="button">
          <Icon name="plus" size={18} color={colors.white} style={styles.fabIcon} />
          <Text style={styles.fabText}>Input New Task</Text>
        </TouchableOpacity>
      )}
      */}

      {/* Bottom Tab */}
      <BottomTabNav
        activeTab="task"
        onTabPress={tab => {
          if (tab === 'attendance') {
            navigation.navigate('AttendanceNew');
          }
          if (tab === 'leaderboard') {
            navigation.navigate('Leaderboard');
          }
          if (tab === 'profile') {
            navigation.navigate('ProfileNew');
          }
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgLight,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  connectivityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.successNew,
  },
  bellButton: {
    marginLeft: 16,
  },
  titleSection: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  title: {
    fontSize: RFValue(22),
    fontFamily: 'Poppins-SemiBold',
    color: colors.textPrimary,
  },
  greeting: {
    fontSize: RFValue(13),
    fontFamily: 'Poppins-Regular',
    color: colors.textSecondary,
    marginBottom: 2,
  },
  nameText: {
    fontSize: RFValue(18),
    fontFamily: 'Poppins-SemiBold',
    color: colors.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 16,
  },
  dateText: {
    fontSize: RFValue(12),
    fontFamily: 'Poppins-Regular',
    color: colors.textSecondary,
    marginTop: 2,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
  },
  scrollContent: {
    paddingBottom: 80,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: RFValue(14),
    fontFamily: 'Poppins-Regular',
    color: colors.textSecondary,
    marginTop: 40,
  },
  fab: {
    position: 'absolute',
    bottom: 70,
    alignSelf: 'center',
    backgroundColor: colors.navy,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    elevation: 4,
    shadowColor: colors.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  fabDisabled: {
    opacity: 0.4,
  },
  fabIcon: {
    marginRight: 6,
  },
  fabText: {
    fontSize: RFValue(13),
    fontFamily: 'Poppins-SemiBold',
    color: colors.white,
  },
});

export default HomeScreen;
