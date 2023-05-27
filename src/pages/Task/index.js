import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Image,
  PermissionsAndroid,
} from 'react-native';
import colors from '../../styles/colors';
import {taskAction} from '../../store/actions/teknisi/task';
import {useSelector, connect,useDispatch} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {RFValue} from 'react-native-responsive-fontsize';
import {useIsFocused} from '@react-navigation/native';
import {TextMask} from 'react-native-masked-text';
import { connectToSocket } from '../../store/actions/socket';
import io from 'socket.io-client';

const TaskScreen = ({navigation, taskAction}) => {
  const [token, setToken] = useState(null);
  const tasks = useSelector(state => state.dataTask.task);
  const isFocused = useIsFocused();
  const dispatch = useDispatch();
  let socket;

  useEffect(() => {
    // get data login
    async function getDataLogin() {
      try {
        const token = await AsyncStorage.getItem('user_token');
        setToken(token);
        if (isFocused) {
          handleTask(token);
        }
      } catch (e) {
        ////console.log(e)
      }
    }
    socket = io('https://sigesit.asidikrdn.my.id/live-tracking/v1', {
      path: '/live-tracking/v1',
    });
    dispatch(connectToSocket(socket));
    getDataLogin();
    return () => {
      if (socket) socket.disconnect();
    };
  }, [isFocused]);

  const handleTask = token => {
    taskAction(token);
  };

  const renderItemTask = ({item, index}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          if (item.status?.status === 'Open') {
            navigation.navigate('DetailTask', item);
          } else if (item.status?.status == 'In Progress') {
            navigation.navigate('DetailTask', item);
          } else if (item.status?.status == 'Resolved') {
            navigation.navigate('DetailTask', item);
          }
        }}>
        <View
          style={{
            backgroundColor: colors.gray,
            marginVertical: 8,
            width: Dimensions.get('screen').width * 0.9,
            borderRadius: 8,
          }}>
          <View
            style={{paddingHorizontal: 15, marginTop: 15, marginBottom: 15}}>
            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(14),
                }}>
                {'Task ID'}
              </Text>

              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-Regular',
                  fontSize: RFValue(14),
                }}>
                {item.taskId}
              </Text>
            </View>
            <Text
              style={{
                color: colors.black,
                fontFamily: 'Poppins-Regular',
                fontSize: RFValue(14),
                marginTop: 10,
              }}>
              {'Perbaikan mesin FotoKopi'}
            </Text>
            <Text
              style={{
                color: colors.black,
                fontFamily: 'Poppins-Regular',
                fontSize: RFValue(12),
              }}
              numberOfLines={2}>
              {item?.customer?.address}
            </Text>

            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-SemiBold',
                  fontSize: RFValue(12),
                  marginTop: 15,
                }}>
                {item.customer?.fullName} - {item.customer?.userId}
              </Text>
              <Text
                style={{
                  color: colors.black,
                  fontFamily: 'Poppins-SemiBold',
                  fontSize: RFValue(12),
                  marginTop: 15,
                }}>
                {item.status?.status}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      <View style={{alignItems: 'center', marginTop: 15}}>
        <FlatList
          data={tasks}
          renderItem={renderItemTask}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          ListEmptyComponent={() => {
            return (
              <View
                style={{
                  alignItems: 'center',
                  marginTop: Dimensions.get('screen').height * 0.19,
                }}>
                <Image
                  source={require('../../assets/images/empty.png')}
                  style={{width: 90, height: 90}}
                />
                <Text
                  style={{
                    color: colors.black,
                    fontFamily: 'Poppins-Regular',
                    fontSize: RFValue(14),
                    marginTop: 10,
                  }}>
                  Data tidak ada
                </Text>
              </View>
            );
          }}
        />
      </View>
    </View>
  );
};

const mapStateToProps = state => {
  return state.dataTask;
};

const mapDispatchToProps = {
  taskAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(TaskScreen);
