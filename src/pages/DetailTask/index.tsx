import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Linking,
  Alert,
} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import Icon from 'react-native-vector-icons/Feather';
import * as Location from 'expo-location';
import {DetailTaskSkeleton} from '../../component/ScreenSkeleton';
import OSMMap from '../../component/OSMMap';
import BottomSheet from '@gorhom/bottom-sheet';
import StatusBadge from '../../component/StatusBadge';
import InfoCard from '../../component/InfoCard';
import ProgressStepper from '../../component/ProgressStepper';
import TeknisiCard from '../../component/TeknisiCard';
import BottomTabNav from '../../component/BottomTabNav';
import colors from '../../styles/colors';
import type {Step} from '../../component/ProgressStepper';

const MOCK_TASK = {
  id: '1',
  companyName: 'PT. Global Logistics',
  address: 'Jl. Sudirman No. 42, 5th Floor, Suite 501',
  status: 'in_progress',
  taskType: 'Perbaikan Mesin Fotokopi',
  errorCode: 'Error 501',
  estimatedArrival: '12 menit',
  remainingDistance: '0.8 km tersisa',
  machineName: 'Canon imageRUNNER 2625i',
  machineSerial: 'SN: 8820-X',
  teknisiName: 'Andi Saputra',
  teknisiRating: 4.8,
  teknisiRole: 'Teknisi Senior',
  teknisiPhone: '+6281234567890',
  customerPhone: '+6281298765432',
  progressStep: 1,
  originCoord: {latitude: -6.175, longitude: 106.827},
  destCoord: {latitude: -6.2, longitude: 106.845},
};

const STEP_LABELS = ['MULAI', 'DI JALAN', 'SAMPAI', 'SELESAI'];

const getStepsFromProgress = (progressStep: number): Step[] => {
  return STEP_LABELS.map((label, index) => {
    let status: 'completed' | 'active' | 'upcoming';
    if (index < progressStep) {
      status = 'completed';
    } else if (index === progressStep) {
      status = 'active';
    } else {
      status = 'upcoming';
    }
    return {label, status};
  });
};

const DetailTaskNewScreen = ({navigation, route}: any) => {
  const task = route?.params?.task || MOCK_TASK;
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['45%', '85%'], []);
  const [routeCoords, setRouteCoords] = useState<Array<{latitude: number; longitude: number}>>([]);
  const [currentLocation, setCurrentLocation] = useState({latitude: -6.241001858122231, longitude: 106.83308823713459});
  const [isLoading, setIsLoading] = useState(true);

  const steps = useMemo(
    () => getStepsFromProgress(task.progressStep ?? 1),
    [task.progressStep],
  );

  // Simple timeout to switch from skeleton to content
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Check & request location permission + get current location
  useEffect(() => {
    const initLocation = async () => {
      const {status: existing} = await Location.getForegroundPermissionsAsync();
      let permGranted = existing === 'granted';

      if (!permGranted) {
        const {status} = await Location.requestForegroundPermissionsAsync();
        permGranted = status === 'granted';
        if (!permGranted) {
          Alert.alert(
            'Izin Lokasi Diperlukan',
            'Tanpa izin lokasi, posisi Anda tidak dapat ditampilkan di peta.',
            [
              {text: 'Buka Pengaturan', onPress: () => Linking.openSettings()},
              {text: 'Nanti', style: 'cancel'},
            ],
          );
          setIsLoading(false);
          return;
        }
      }

      // Get current position
      try {
        const loc = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });
        setCurrentLocation({
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
        });
        console.log('[DetailTask] Current location: https://www.google.com/maps?q=' + loc.coords.latitude + ',' + loc.coords.longitude);
        setIsLoading(false);
      } catch (err) {
        console.warn('Failed to get current location:', err);
        setIsLoading(false);
      }
    };
    initLocation();
  }, []);

  // Route coords for OSRM polyline (uses current location as origin)
  useEffect(() => {
    const fetchRoute = async () => {
      try {
        const origin = currentLocation;
        const dest = task.destCoord;
        const url = `https://router.project-osrm.org/route/v1/driving/${origin.longitude},${origin.latitude};${dest.longitude},${dest.latitude}?overview=full&geometries=geojson`;
        const res = await fetch(url);
        const data = await res.json();
        if (data.routes && data.routes.length > 0) {
          const coords = data.routes[0].geometry.coordinates.map(
            (c: [number, number]) => ({latitude: c[1], longitude: c[0]}),
          );
          setRouteCoords(coords);
        }
      } catch (err) {
        console.warn('OSRM route fetch failed:', err);
      }
    };
    fetchRoute();
  }, [currentLocation, task.destCoord]);

  const handleSheetChanges = useCallback((index: number) => {
    // Bottom sheet index changed
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />

      {/* Map — OpenStreetMap via Leaflet WebView (free, no API key) */}
      <OSMMap
        origin={currentLocation}
        destination={task.destCoord}
        routeCoords={routeCoords}
        style={styles.map}
      />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          accessibilityLabel="Back"
          accessibilityRole="button">
          <Icon name="arrow-left" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      {/* Bottom Sheet */}
      <BottomSheet
        ref={bottomSheetRef}
        index={0}
        snapPoints={snapPoints}
        onChange={handleSheetChanges}
        backgroundStyle={styles.bottomSheetBg}
        handleIndicatorStyle={styles.handleIndicator}>
        <ScrollView
          style={styles.sheetContent}
          contentContainerStyle={styles.sheetContentContainer}
          showsVerticalScrollIndicator={false}>
          {isLoading ? <DetailTaskSkeleton /> : (<>
          {/* Detail Tugas Header */}
          <View style={styles.detailHeader}>
            <Text style={styles.detailTitle}>Detail Tugas</Text>
            <StatusBadge status="pending" label="Sedang Berjalan" />
          </View>

          {/* Company Name + Call Customer */}
          <View style={styles.companyRow}>
            <Text style={styles.companyName}>{task.companyName}</Text>
            <TouchableOpacity
              style={styles.callButton}
              onPress={() => Linking.openURL(`tel:${task.customerPhone || task.teknisiPhone}`)}>
              <Icon name="phone" size={16} color={colors.accent} />
            </TouchableOpacity>
          </View>

          {/* Info Card - Tipe Tugas only (full width) */}
          <View style={styles.infoCardRow}>
            <View style={{flex: 1}}>
              <InfoCard
                label="TIPE TUGAS"
                value={task.taskType}
                subValue={task.errorCode}
                subValueColor={colors.dangerNew}
              />
            </View>
          </View>

          {/* Machine Info */}
          <View style={styles.infoRow}>
            <Icon name="printer" size={16} color={colors.textSecondary} />
            <Text style={styles.infoText}>
              {task.machineName} · {task.machineSerial}
            </Text>
          </View>

          {/* Address Info */}
          <View style={styles.infoRow}>
            <Icon name="map-pin" size={16} color={colors.textSecondary} />
            <Text style={styles.infoText}>{task.address}</Text>
          </View>

          {/* Progress Stepper */}
          <View style={styles.stepperSection}>
            <ProgressStepper steps={steps} />
          </View>

          {/* Teknisi Section */}
          <Text style={styles.sectionLabel}>TEKNISI BERTUGAS</Text>
          <TeknisiCard
            name={task.teknisiName}
            rating={task.teknisiRating}
            role={task.teknisiRole}
            phone=""
            avatarUri={task.teknisiAvatar}
          />
          </>)}
        </ScrollView>
      </BottomSheet>

      {/* Bottom Tab Nav */}
      <View style={styles.bottomTabContainer}>
        <BottomTabNav
          activeTab="task"
          onTabPress={tab => {
            if (tab === 'attendance') {
              navigation.navigate('Checkin');
            }
            if (tab === 'profile') {
              navigation.navigate('Profile');
            }
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgLight,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  header: {
    position: 'absolute',
    top: 80,
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 10,
    elevation: 4,
    shadowColor: colors.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerTitle: {
    fontSize: RFValue(14),
    fontFamily: 'Poppins-SemiBold',
    color: colors.navy,
    letterSpacing: 1,
  },
  bottomSheetBg: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  handleIndicator: {
    backgroundColor: colors.gray4,
    width: 40,
  },
  sheetContent: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sheetContentContainer: {
    paddingBottom: 80,
  },
  detailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailTitle: {
    fontSize: RFValue(16),
    fontFamily: 'Poppins-SemiBold',
    color: colors.textPrimary,
  },
  companyName: {
    fontSize: RFValue(14),
    fontFamily: 'Poppins-SemiBold',
    color: colors.navy,
    marginBottom: 12,
    flex: 1,
  },
  companyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  callButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.5,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  infoCardRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  infoCardWrapper: {
    flex: 1,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoText: {
    fontSize: RFValue(11),
    fontFamily: 'Poppins-Regular',
    color: colors.textSecondary,
    marginLeft: 8,
    flex: 1,
  },
  stepperSection: {
    marginVertical: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.gray5,
  },
  sectionLabel: {
    fontSize: RFValue(9),
    fontFamily: 'Poppins-SemiBold',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  bottomTabContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});

export default DetailTaskNewScreen;
