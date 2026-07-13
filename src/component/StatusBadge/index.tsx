import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {STATUS_COLORS} from '../../styles/colors';
import {RFValue} from 'react-native-responsive-fontsize';

export type TaskStatus = 'waiting' | 'pending' | 'repeat' | 'done';

interface StatusBadgeProps {
  status: TaskStatus;
  label?: string;
}

const DEFAULT_LABELS: Record<TaskStatus, string> = {
  waiting: 'Waiting',
  pending: 'Pending',
  repeat: 'Repeat',
  done: 'Done',
};

export const getStatusBadgeStyle = (status: TaskStatus) => {
  const colors = STATUS_COLORS[status] || STATUS_COLORS.waiting;
  return {
    backgroundColor: colors.bg,
    color: colors.text,
    label: DEFAULT_LABELS[status] || 'Unknown',
  };
};

const StatusBadge: React.FC<StatusBadgeProps> = ({status, label}) => {
  const badgeStyle = getStatusBadgeStyle(status);
  const displayLabel = label || badgeStyle.label;

  return (
    <View style={[styles.badge, {backgroundColor: badgeStyle.backgroundColor}]}>
      <Text style={[styles.text, {color: badgeStyle.color}]}>
        {displayLabel}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: RFValue(10),
    fontFamily: 'Poppins-SemiBold',
    textTransform: 'uppercase',
  },
});

export default StatusBadge;
