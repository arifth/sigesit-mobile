import React, {useEffect, useRef} from 'react';
import {View, StyleSheet, Animated} from 'react-native';
import colors from '../../styles/colors';

const TaskCardSkeleton: React.FC = () => {
  const shimmerAnim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const shimmer = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, {toValue: 1, duration: 800, useNativeDriver: true}),
        Animated.timing(shimmerAnim, {toValue: 0.3, duration: 800, useNativeDriver: true}),
      ]),
    );
    shimmer.start();
    return () => shimmer.stop();
  }, []);

  return (
    <View style={styles.card}>
      {/* Header row */}
      <View style={styles.headerRow}>
        <Animated.View style={[styles.titleBar, {opacity: shimmerAnim}]} />
        <Animated.View style={[styles.badge, {opacity: shimmerAnim}]} />
      </View>
      {/* Address */}
      <Animated.View style={[styles.addressBar, {opacity: shimmerAnim}]} />
      {/* Info row */}
      <Animated.View style={[styles.infoBar, {opacity: shimmerAnim}]} />
      {/* Button */}
      <Animated.View style={[styles.buttonBar, {opacity: shimmerAnim}]} />
    </View>
  );
};

export const TaskListSkeleton: React.FC<{count?: number}> = ({count = 3}) => {
  return (
    <View>
      {Array.from({length: count}).map((_, i) => (
        <TaskCardSkeleton key={i} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  titleBar: {
    width: '60%',
    height: 16,
    borderRadius: 4,
    backgroundColor: '#E2E8F0',
  },
  badge: {
    width: 60,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#E2E8F0',
  },
  addressBar: {
    width: '80%',
    height: 12,
    borderRadius: 4,
    backgroundColor: '#E2E8F0',
    marginBottom: 12,
  },
  infoBar: {
    width: '50%',
    height: 12,
    borderRadius: 4,
    backgroundColor: '#E2E8F0',
    marginBottom: 14,
  },
  buttonBar: {
    width: '100%',
    height: 44,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
  },
});

export default TaskCardSkeleton;
