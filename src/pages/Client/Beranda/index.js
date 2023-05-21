import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
  RefreshControl,
  ScrollView,
  FlatList,
} from 'react-native';
import colors from '../../../styles/colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icons from 'react-native-vector-icons/Feather';
import {connect, useSelector} from 'react-redux';
import {profileAction} from '../../../store/actions/customer/profile';
import {logoutAction} from '../../../store/actions/customer/auth';

const BerandaClientScreen = ({navigation, profileAction, logoutAction}) => {
  const [token, setToken] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const profile = useSelector(state => state.dataProfile.profile);
  const wait = timeout => {
    return new Promise(resolve => setTimeout(resolve, timeout));
  };

  const onRefresh = useCallback(token => {
    setRefreshing(true);
    wait(2000).then(() => {
      getUser(token);
      setRefreshing(false);
    });
  }, []);

  useEffect(() => {
    // get data login
    async function getDataLogin() {
      try {
        const token = await AsyncStorage.getItem('user_token');
        const role = await AsyncStorage.getItem('role');
        getUser(token);
        setToken(token);
      } catch (e) {
        ////console.log(e)
      }
    }
    getDataLogin();
  }, []);

  // user
  const getUser = token => {
    profileAction(token);
  };

  const dataMenu = [
    {
      id: 1,
      title: 'Mesin',
      image: require('../../../assets/icons/kunci.png'),
    },
    {
      id: 2,
      title: 'Barcode',
      image: require('../../../assets/icons/qr.png'),
    },
    {
      id: 3,
      title: 'Perbaikan',
      image: require('../../../assets/icons/note.png'),
    },
    {
      id: 4,
      title: 'Profile',
      image: require('../../../assets/icons/profile.png'),
    },
  ];

  const renderItem = ({item, index}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          if (item.title == 'Mesin') {
            navigation.navigate('ListMesin');
          } else if (item.title == 'Barcode') {
            navigation.navigate('Barcode');
          } else if (item.title == 'Perbaikan') {
            navigation.navigate('ListPerbaikan');
          } else {
            navigation.navigate('ProfileCustomer');
          }
        }}
        style={{
          backgroundColor: colors.primary,
          width: Dimensions.get('screen').width * 0.3,
          borderRadius: 10,
          marginHorizontal: 8,
          marginVertical: 8,
        }}>
        <View
          style={{
            paddingHorizontal: 15,
            marginTop: 15,
            marginBottom: 15,
            alignItems: 'center',
          }}>
          <Image
            source={item.image}
            style={{
              width: 35,
              height: 35,
              marginTop: 15,
              alignItems: 'center',
            }}
          />
          <Text
            style={{
              color: colors.white,
              marginTop: 15,
              fontFamily: 'Poppins-Regular',
              fontSize: 14,
              textAlign: 'center',
            }}>
            {item.title}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerWrapper}>
        <View style={styles.wrapperContent}>
          <View style={styles.content1}>
            <View style={{alignItems: 'center'}}>
              <Image
                source={
                  profile?.image == null
                    ? require('../../../assets/images/profile.png')
                    : {uri: profile?.image}
                }
                style={styles.img}
                borderRadius={profile?.image == null ? null : 80}
              />
            </View>
            <View style={styles.descContent1}>
              <Text style={styles.descTitle}>
                {profile?.fullName} - {profile?.userId}
              </Text>
            </View>
          </View>
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => onRefresh(token)}
          />
        }>
        <View
          style={{
            alignItems: 'center',
            marginTop: Dimensions.get('screen').height * 0.05,
          }}>
          <FlatList data={dataMenu} renderItem={renderItem} numColumns={2} />
        </View>
      </ScrollView>
    </View>
  );
};

const mapStateToProps = state => {
  return state.dataProfile;
};

const mapDispatchToProps = {
  profileAction,
  logoutAction,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(BerandaClientScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  headerWrapper: {
    backgroundColor: colors.primary,
    height: Dimensions.get('screen').height * 0.25,
    elevation: 8,
    // borderBottomStartRadius: 20,
    // borderBottomEndRadius: 20,
  },
  wrapperContent: {
    alignItems: 'center',
    marginTop: Dimensions.get('screen').height * 0.048,
  },
  content1: {
    flexDirection: 'column',
  },
  descContent1: {
    marginTop: 15,
    alignItems: 'center',
  },
  img: {
    width: 90,
    height: 90,
  },
  descTitle: {
    color: colors.white,
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
  },
});
