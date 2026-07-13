import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {RFValue} from 'react-native-responsive-fontsize';
import colors from '../../styles/colors';

export type TabName = 'task' | 'attendance' | 'leaderboard' | 'profile';

interface BottomTabNavProps {
  activeTab: TabName;
  onTabPress: (tab: TabName) => void;
}

const TAB_CONFIG: Array<{name: TabName; icon: string; label: string}> = [
  {name: 'task', icon: 'file-text', label: 'Tugas'},
  {name: 'attendance', icon: 'calendar', label: 'Presensi'},
  {name: 'leaderboard', icon: 'award', label: 'Peringkat'},
  {name: 'profile', icon: 'user', label: 'Profil'},
];

const BottomTabNav: React.FC<BottomTabNavProps> = ({activeTab, onTabPress}) => {
  return (
    <View style={styles.container}>
      {TAB_CONFIG.map(tab => {
        const isActive = activeTab === tab.name;
        const color = isActive ? colors.navy : colors.textSecondary;
        return (
          <TouchableOpacity
            key={tab.name}
            style={styles.tab}
            onPress={() => onTabPress(tab.name)}
            activeOpacity={0.7}>
            <Icon name={tab.icon} size={22} color={color} />
            <Text style={[styles.label, {color}]}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    height: 60,
    paddingBottom: 4,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: RFValue(10),
    fontFamily: 'Poppins-Regular',
    marginTop: 4,
  },
});

export default BottomTabNav;
