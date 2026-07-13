import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import Icon from 'react-native-vector-icons/Feather';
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

const ProgressStepper: React.FC<ProgressStepperProps> = ({steps}) => {
  return (
    <View style={styles.container}>
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        const nextStep = steps[index + 1];
        const lineColor =
          step.status === 'completed' && nextStep?.status !== 'upcoming'
            ? colors.accent
            : colors.gray4;

        return (
          <View key={index} style={styles.stepWrapper}>
            <View style={styles.stepRow}>
              {/* Circle */}
              {step.status === 'completed' && (
                <View style={[styles.circle, styles.circleCompleted]}>
                  <Icon name="check" size={14} color={colors.white} />
                </View>
              )}
              {step.status === 'active' && (
                <View style={[styles.circle, styles.circleActive]} />
              )}
              {step.status === 'upcoming' && (
                <View style={[styles.circle, styles.circleUpcoming]} />
              )}

              {/* Connecting line */}
              {!isLast && (
                <View
                  style={[styles.line, {backgroundColor: lineColor}]}
                />
              )}
            </View>
            {/* Label */}
            <Text
              style={[
                styles.label,
                step.status === 'upcoming' && styles.labelUpcoming,
              ]}
              numberOfLines={1}>
              {step.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  stepWrapper: {
    flex: 1,
    alignItems: 'center',
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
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
  circleActive: {
    backgroundColor: colors.accent,
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  circleUpcoming: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: colors.gray4,
  },
  line: {
    flex: 1,
    height: 2,
    marginHorizontal: 4,
  },
  label: {
    fontSize: RFValue(8),
    fontFamily: 'Poppins-Regular',
    color: colors.textPrimary,
    marginTop: 6,
    textAlign: 'center',
  },
  labelUpcoming: {
    color: colors.textSecondary,
  },
});

export default ProgressStepper;
