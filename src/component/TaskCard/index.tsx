import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import Icon from 'react-native-vector-icons/Feather';
import StatusBadge, {TaskStatus} from '../StatusBadge';
import colors, {STATUS_COLORS, ACTION_BUTTON_TEXT} from '../../styles/colors';

interface TaskCardProps {
  companyName: string;
  address: string;
  status: TaskStatus;
  targetTime: string;
  remainingTime?: string;
  completedTime?: string;
  responseTime?: string;
  travelTime?: string;
  isExceedingTarget?: boolean;
  previousVisitInfo?: string;
  actionButtonText?: string;
  onActionPress?: () => void;
}

interface TaskCardDisplay {
  showActionButton: boolean;
  actionText: string | undefined;
  showRedBorder: boolean;
  showExceedWarning: boolean;
  showCompletedInfo: boolean;
  buttonStyle: 'solid' | 'outlined' | 'none';
}

/**
 * Pure deterministic function that resolves TaskCard display logic based on status.
 * Preconditions: task.status is a valid TaskStatus
 * Postconditions:
 * - showActionButton = true iff status !== 'done'
 * - actionText defined iff showActionButton = true
 * - showRedBorder = true iff status === 'repeat'
 * - showExceedWarning = true iff isExceedingTarget && status !== 'done'
 * - showCompletedInfo = true iff status === 'done'
 */
export const resolveTaskCardDisplay = (
  status: TaskStatus,
  isExceedingTarget?: boolean,
  actionButtonText?: string,
): TaskCardDisplay => {
  const showActionButton = status !== 'done';
  const actionText = showActionButton
    ? actionButtonText || ACTION_BUTTON_TEXT[status as keyof typeof ACTION_BUTTON_TEXT]
    : undefined;
  const showRedBorder = status === 'repeat';
  const showExceedWarning = !!isExceedingTarget && status !== 'done';
  const showCompletedInfo = status === 'done';

  let buttonStyle: 'solid' | 'outlined' | 'none' = 'none';
  if (status === 'waiting' || status === 'repeat') {
    buttonStyle = 'solid';
  } else if (status === 'pending') {
    buttonStyle = 'outlined';
  }

  return {
    showActionButton,
    actionText,
    showRedBorder,
    showExceedWarning,
    showCompletedInfo,
    buttonStyle,
  };
};

const TaskCard: React.FC<TaskCardProps> = ({
  companyName,
  address,
  status,
  targetTime,
  remainingTime,
  completedTime,
  responseTime,
  travelTime,
  isExceedingTarget,
  previousVisitInfo,
  actionButtonText,
  onActionPress,
}) => {
  const display = resolveTaskCardDisplay(status, isExceedingTarget, actionButtonText);

  const renderInfoRow = () => {
    switch (status) {
      case 'waiting':
        return (
          <View style={styles.infoRow}>
            <Icon name="clock" size={RFValue(13)} color={colors.textSecondary} />
            <Text style={styles.infoText}>
              Target: {targetTime}
              {remainingTime ? (
                <Text>
                  {' • '}
                  <Text style={styles.infoTextBold}>Remaining: {remainingTime}</Text>
                </Text>
              ) : null}
            </Text>
          </View>
        );

      case 'pending':
        return (
          <View style={styles.infoRow}>
            <Icon name="clock" size={RFValue(13)} color={colors.textSecondary} />
            <Text style={styles.infoText}>
              {travelTime ? `Travel Time: ${travelTime}` : `Target: ${targetTime}`}
              {display.showExceedWarning ? (
                <Text style={styles.exceedingText}>{' • '}Exceeding Target</Text>
              ) : null}
            </Text>
          </View>
        );

      case 'repeat':
        return (
          <View style={styles.infoRow}>
            <Icon name="clock" size={RFValue(13)} color={colors.textSecondary} />
            <Text style={styles.infoText}>
              {previousVisitInfo || `Target: ${targetTime}`}
              {previousVisitInfo ? (
                <Text>{' • '}Service required again</Text>
              ) : remainingTime ? (
                <Text>
                  {' • '}
                  <Text style={styles.infoTextBold}>Remaining: {remainingTime}</Text>
                </Text>
              ) : null}
            </Text>
          </View>
        );

      case 'done':
        return (
          <View style={styles.infoRow}>
            <Icon name="check-circle" size={RFValue(13)} color={colors.successNew} />
            <Text style={styles.infoText}>
              Completed at {completedTime}
              {responseTime ? ` • Response: ${responseTime}` : ''}
            </Text>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <View
      style={[
        styles.card,
      ]}>
      {/* Header row: company name + status badge */}
      <View style={styles.headerRow}>
        <Text style={styles.companyName} numberOfLines={1}>
          {companyName}
        </Text>
        <StatusBadge status={status} />
      </View>

      {/* Address */}
      <Text style={styles.address} numberOfLines={2}>
        {address}
      </Text>

      {/* Info row */}
      {renderInfoRow()}

      {/* Exceeding target warning (for waiting/repeat when exceeding) */}
      {display.showExceedWarning && status !== 'pending' && (
        <View style={styles.warningRow}>
          <Text style={styles.exceedingText}>Exceeding Target</Text>
        </View>
      )}

      {/* Action button */}
      {display.showActionButton && display.actionText && (
        <TouchableOpacity
          style={[
            styles.actionButton,
            display.buttonStyle === 'solid' && styles.actionButtonSolid,
            display.buttonStyle === 'outlined' && styles.actionButtonOutlined,
          ]}
          onPress={onActionPress}
          activeOpacity={0.7}>
          <Text
            style={[
              styles.actionButtonText,
              display.buttonStyle === 'solid' && styles.actionButtonTextSolid,
              display.buttonStyle === 'outlined' && styles.actionButtonTextOutlined,
            ]}>
            {display.actionText}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardBg,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: colors.black,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  companyName: {
    fontSize: RFValue(14),
    fontFamily: 'Poppins-SemiBold',
    color: colors.textPrimary,
    flex: 1,
    marginRight: 8,
  },
  address: {
    fontSize: RFValue(11),
    fontFamily: 'Poppins-Regular',
    color: colors.textSecondary,
    marginBottom: 10,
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
    marginLeft: 6,
    flex: 1,
  },
  infoTextBold: {
    fontFamily: 'Poppins-SemiBold',
    color: colors.textPrimary,
  },
  exceedingText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#EF4444',
  },
  warningRow: {
    marginBottom: 12,
    marginLeft: 20,
  },
  actionButton: {
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonSolid: {
    backgroundColor: colors.navy,
  },
  actionButtonOutlined: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.navy,
  },
  actionButtonText: {
    fontSize: RFValue(13),
    fontFamily: 'Poppins-SemiBold',
  },
  actionButtonTextSolid: {
    color: colors.white,
  },
  actionButtonTextOutlined: {
    color: colors.navy,
  },
});

export default TaskCard;
