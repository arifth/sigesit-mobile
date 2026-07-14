import React, {useEffect, useRef} from 'react';
import {View, StyleSheet, Animated} from 'react-native';
import colors from '../../styles/colors';

const ShimmerBar: React.FC<{width: string | number; height: number; style?: any}> = ({width, height, style}) => {
  const anim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const shimmer = Animated.loop(
      Animated.sequence([
        Animated.timing(anim, {toValue: 1, duration: 800, useNativeDriver: true}),
        Animated.timing(anim, {toValue: 0.3, duration: 800, useNativeDriver: true}),
      ]),
    );
    shimmer.start();
    return () => shimmer.stop();
  }, []);

  return (
    <Animated.View
      style={[{width: width as any, height, borderRadius: 6, backgroundColor: '#E2E8F0', opacity: anim}, style]}
    />
  );
};

/** Skeleton for Detail Task screen */
export const DetailTaskSkeleton: React.FC = () => (
  <View style={styles.container}>
    {/* Map placeholder */}
    <ShimmerBar width="100%" height={200} style={{borderRadius: 0, marginBottom: 16}} />
    {/* Title + badge */}
    <View style={styles.row}>
      <ShimmerBar width="50%" height={20} />
      <ShimmerBar width={80} height={24} style={{borderRadius: 12}} />
    </View>
    {/* Company */}
    <ShimmerBar width="70%" height={16} style={{marginTop: 12}} />
    {/* Info card */}
    <ShimmerBar width="100%" height={70} style={{marginTop: 16, borderRadius: 10}} />
    {/* Machine + address */}
    <ShimmerBar width="80%" height={12} style={{marginTop: 16}} />
    <ShimmerBar width="90%" height={12} style={{marginTop: 10}} />
    {/* Stepper */}
    <View style={[styles.row, {marginTop: 20}]}>
      <ShimmerBar width={24} height={24} style={{borderRadius: 12}} />
      <ShimmerBar width="20%" height={2} style={{marginHorizontal: 4}} />
      <ShimmerBar width={24} height={24} style={{borderRadius: 12}} />
      <ShimmerBar width="20%" height={2} style={{marginHorizontal: 4}} />
      <ShimmerBar width={24} height={24} style={{borderRadius: 12}} />
      <ShimmerBar width="20%" height={2} style={{marginHorizontal: 4}} />
      <ShimmerBar width={24} height={24} style={{borderRadius: 12}} />
    </View>
    {/* Teknisi */}
    <View style={[styles.row, {marginTop: 24}]}>
      <ShimmerBar width={40} height={40} style={{borderRadius: 20}} />
      <View style={{marginLeft: 12, flex: 1}}>
        <ShimmerBar width="60%" height={14} />
        <ShimmerBar width="40%" height={10} style={{marginTop: 6}} />
      </View>
    </View>
  </View>
);

/** Skeleton for Attendance screen */
export const AttendanceSkeleton: React.FC = () => (
  <View style={styles.container}>
    {/* Clock */}
    <ShimmerBar width="100%" height={90} style={{borderRadius: 12, marginBottom: 12}} />
    {/* Map */}
    <ShimmerBar width="100%" height={100} style={{borderRadius: 12, marginBottom: 12}} />
    {/* Badges */}
    <View style={styles.row}>
      <ShimmerBar width="30%" height={14} />
      <ShimmerBar width="30%" height={14} />
      <ShimmerBar width="30%" height={14} />
    </View>
    {/* Buttons */}
    <View style={[styles.row, {marginTop: 16}]}>
      <ShimmerBar width="48%" height={90} style={{borderRadius: 12}} />
      <ShimmerBar width="48%" height={90} style={{borderRadius: 12}} />
    </View>
    {/* History */}
    <ShimmerBar width="100%" height={180} style={{borderRadius: 12, marginTop: 16}} />
  </View>
);

/** Skeleton for Leaderboard screen */
export const LeaderboardSkeleton: React.FC = () => (
  <View style={styles.container}>
    {/* Header */}
    <ShimmerBar width="60%" height={22} style={{marginBottom: 8}} />
    <ShimmerBar width="80%" height={12} style={{marginBottom: 24}} />
    {/* Podium */}
    <View style={[styles.row, {justifyContent: 'center', marginBottom: 24}]}>
      <ShimmerBar width={56} height={56} style={{borderRadius: 28}} />
      <ShimmerBar width={72} height={72} style={{borderRadius: 36, marginHorizontal: 16}} />
      <ShimmerBar width={56} height={56} style={{borderRadius: 28}} />
    </View>
    {/* Rank cards */}
    <ShimmerBar width="100%" height={60} style={{borderRadius: 12, marginBottom: 10}} />
    <ShimmerBar width="100%" height={60} style={{borderRadius: 12, marginBottom: 10}} />
    <ShimmerBar width="100%" height={60} style={{borderRadius: 12, marginBottom: 10}} />
  </View>
);

const styles = StyleSheet.create({
  container: {padding: 16},
  row: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'},
});

export default ShimmerBar;
