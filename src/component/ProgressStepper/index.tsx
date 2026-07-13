import React, {useEffect, useRef} from 'react';
import {View, Text, StyleSheet, Animated} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import Icon from '@expo/vector-icons/Feather';
import colors from '../../styles/colors';

export type StepStatus = 'completed' | 'active' | 'upcoming';

export interface Step {
  label: string;
  status: StepStatus;
}

interface ProgressStepperProps {
  steps: Step[];
}

const CIRCLE_SIZE = 24;
const ACTIVE_SIZE = 16;

const PulsingDot: React.FC = () => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0.6)).current;

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(scaleAnim, {toValue: 1.8, duration: 800, useNativeDriver: true}),
          Animated.timing(opacityAnim, {toValue: 0, duration: 800, useNativeDriver: true}),
        ]),
        Animated.parallel([
          Animated.timing(scaleAnim, {toValue: 1, duration: 0, useNativeDriver: true}),
          Animated.timing(opacityAnim, {toValue: 0.6, duration: 0, useNativeDriver: true}),
        ]),
      ]),
    );
    pulse.start();
    return () => pulse.stop();
  }, []);

  return (
    <Animated.View
      style={[
        styles.pulseRing,
        {transform: [{scale: scaleAnim}], opacity: opacityAnim},
      ]}
    />
  );
};

const ProgressStepper: React.FC<ProgressStepperProps> = ({steps}) => {
  return (
    <View style={styles.container}>
      {/* Circles + Lines row */}
      <View style={styles.row}>
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          const lineColor =
            step.status === 'completed' ? colors.accent : colors.gray4;

          return (
            <React.Fragment key={index}>
              {/* Circle */}
              <View style={styles.circleContainer}>
                {step.status === 'completed' && (
                  <View style={[styles.circle, styles.circleCompleted]}>
                    <Icon name="check" size={12} color={colors.white} />
                  </View>
                )}
                {step.status === 'active' && (
                  <View style={styles.activeContainer}>
                    <PulsingDot />
                    <View style={[styles.circle, styles.circleActive]} />
                  </View>
                )}
                {step.status === 'upcoming' && (
                  <View style={[styles.circle, styles.circleUpcoming]} />
                )}
              </View>

              {/* Line between circles */}
              {!isLast && (
                <View style={[styles.line, {backgroundColor: lineColor}]} />
              )}
            </React.Fragment>
          );
        })}
      </View>

      {/* Labels row */}
      <View style={styles.labelsRow}>
        {steps.map((step, index) => (
          <View key={index} style={styles.labelWrapper}>
            <Text
              style={[
                styles.label,
                step.status === 'upcoming' && styles.labelUpcoming,
                step.status === 'active' && styles.labelActive,
              ]}
              numberOfLines={1}>
              {step.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circleContainer: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleCompleted: {
    backgroundColor: colors.accent,
  },
  activeContainer: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleActive: {
    width: ACTIVE_SIZE,
    height: ACTIVE_SIZE,
    borderRadius: ACTIVE_SIZE / 2,
    backgroundColor: colors.accent,
  },
  pulseRing: {
    position: 'absolute',
    width: ACTIVE_SIZE,
    height: ACTIVE_SIZE,
    borderRadius: ACTIVE_SIZE / 2,
    backgroundColor: colors.accent,
  },
  circleUpcoming: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: colors.gray4,
  },
  line: {
    flex: 1,
    height: 2,
  },
  labelsRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  labelWrapper: {
    flex: 1,
    alignItems: 'center',
  },
  label: {
    fontSize: RFValue(8),
    fontFamily: 'Poppins-Regular',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  labelActive: {
    fontFamily: 'Poppins-SemiBold',
    color: colors.accent,
  },
  labelUpcoming: {
    color: colors.textSecondary,
  },
});

export default ProgressStepper;
