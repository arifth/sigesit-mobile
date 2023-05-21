import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  PermissionsAndroid,
  TouchableOpacity,
  Dimensions,
  StyleSheet,
  Linking,
  Image,
  Alert,
  ScrollView,
} from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import Geocoder from 'react-native-geocoding';
import Permissions from 'react-native-permissions';
import MapViewDirections from 'react-native-maps-directions';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {connect, useSelector} from 'react-redux';
import Icons from 'react-native-vector-icons/Feather';
import colors from '../../../../styles/colors';
import {RFValue} from 'react-native-responsive-fontsize';
import io from 'socket.io-client';

const TrackingScreen = ({navigation, route}) => {
  console.log(route);
  let mapRef = useRef(null);
  const [locations, setLocations] = useState([]);
  const [socket, setSocket] = useState(null);
  const origin = {
    latitude: route?.params?.customer.lat,
    longitude: route?.params?.customer.lng,
  };
  const GOOGLE_MAPS_APIKEY = 'AIzaSyAZczYCZRhZaO5n6CvabgPjDaxSqjMUD30';
  const coordinates = [
    {
      latitude: Number(route?.params?.technician?.lat),
      longitude: Number(route?.params?.technician?.lng),
    },
    {
      latitude: Number(route?.params?.customer?.lat),
      longitude: Number(route?.params?.customer?.lng),
    },
  ];

  useEffect(() => {
    const newSocket = io('https://sigesit.asidikrdn.my.id/live-tracking/v1', {
      path: '/live-tracking/v1',
    });
    console.log(newSocket, 'tracking');
    setSocket(newSocket);
    return () => newSocket.close();
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.on('currentLocations', loc => {
      setLocations(loc);
    });
    socket.on('technicianLocation', loc => {
      setLocations(loc);
    });

    // berhenti listen dari 2 event, lalu disconnect socket saat keluar dari komponen
    return () => {
      socket.off('technicianLocation');
      socket.off('currentLocations');
      socket.disconnect();
    };
  }, [socket]);

  console.log(locations, 'locationss');

  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      <MapView
        initialRegion={{
          latitude: origin.latitude,
          longitude: origin.longitude,
          latitudeDelta: 0.0092,
          longitudeDelta: 0.0081,
        }}
        style={styles.map}
        ref={mapRef}>
        <Marker.Animated ref={mapRef} coordinate={origin} title={'Customer'}>
          <Icons
            name="map-pin"
            style={{
              width: 26,
              height: 26,
              position: 'absolute',
              top: '40%',
              left: '45%',
            }}
            color={colors.primary}
          />
        </Marker.Animated>
        {locations.map(values => {
          let value = {
            latitude: values.latitude,
            longitude: values.longitude,
          };
          return (
            <Marker.Animated ref={mapRef} coordinate={value} title={'Teknisi'}>
              {/* <Icons
              name="map-pin"
              style={{
                width: 26,
                height: 26,
                position: 'absolute',
                top: '40%',
                left: '45%',
              }}
              color={colors.primary}
            /> */}
            </Marker.Animated>
          );
        })}
        {locations.map(value => {
          let values = {
            latitude: value.latitude,
            longitude: value.longitude,
          };

          return (
            value.id !== undefined &&
            value.id !== null && (
              <MapViewDirections
                origin={values}
                destination={origin}
                apikey={GOOGLE_MAPS_APIKEY}
                strokeWidth={3}
                strokeColor="hotpink"
                optimizeWaypoints={true}
                onStart={params => {
                  console.log(
                    `Started routing between "${params.origin}" and "${params.destination}"`,
                  );
                }}
                onReady={result => {
                  console.log(`Distance: ${result.distance} km`);
                  console.log(`Duration: ${result.duration} min.`);

                  // mapRef.fitToCoordinates(result.coordinates, {
                  //     edgePadding: {
                  //         right: (Dimensions.get('window') / 20),
                  //         bottom: (Dimensions.get('window') / 20),
                  //         left: (Dimensions.get('window') / 20),
                  //         top: (Dimensions.get('window') / 20),
                  //     }
                  // });
                }}
                onError={errorMessage => {
                  // console.log('GOT AN ERROR');
                }}
              />
            )
          );
        })}
        {/* <Marker.Animated ref={mapRef} coordinate={coordinates[1]}>
          <Icons
            name="map-pin"
            style={{
              width: 26,
              height: 26,
              position: 'absolute',
              top: '40%',
              left: '45%',
            }}
            color={colors.primary}
          />
        </Marker.Animated> */}
        {/* {coordinates.length >= 2 && (
          <MapViewDirections
            origin={coordinates[0]}
            waypoints={
              coordinates.length > 2 ? coordinates.slice(1, -1) : undefined
            }
            destination={coordinates[coordinates.length - 1]}
            apikey={GOOGLE_MAPS_APIKEY}
            strokeWidth={3}
            strokeColor="hotpink"
            optimizeWaypoints={true}
            onStart={params => {
              console.log(
                `Started routing between "${params.origin}" and "${params.destination}"`,
              );
            }}
            onReady={result => {
              console.log(`Distance: ${result.distance} km`);
              console.log(`Duration: ${result.duration} min.`);

              // mapRef.fitToCoordinates(result.coordinates, {
              //     edgePadding: {
              //         right: (Dimensions.get('window') / 20),
              //         bottom: (Dimensions.get('window') / 20),
              //         left: (Dimensions.get('window') / 20),
              //         top: (Dimensions.get('window') / 20),
              //     }
              // });
            }}
            onError={errorMessage => {
              // console.log('GOT AN ERROR');
            }}
          />
        )} */}
      </MapView>

      <TouchableOpacity
        onPress={() => {
          navigation.goBack();
        }}
        style={{paddingHorizontal: 15, marginTop: 35}}>
        <View
          style={{
            backgroundColor: colors.white,
            width: 40,
            height: 40,
            elevation: 3,
            borderRadius: 40,
          }}>
          <Icons
            name={'arrow-left'}
            size={22}
            color={colors.black}
            style={{alignItems: 'center', alignSelf: 'center', marginTop: 10}}
          />
        </View>
      </TouchableOpacity>
      <View
        style={{
          position: 'absolute',
          bottom: 0,
        }}>
        <View
          style={{
            backgroundColor: colors.white,
            width: Dimensions.get('screen').width,
            height: 180,
            shadowColor: '#000',
            shadowOffset: {
              width: 0,
              height: 2,
            },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            // borderRadius: 10,
            borderTopEndRadius: 20,
            borderTopStartRadius: 20,
            elevation: 5,
          }}>
          <View
            style={{
              paddingHorizontal: 15,
              marginTop: 20,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{flexDirection: 'row', marginTop: 2}}>
              <Image
                source={{uri: route?.params?.technician?.image}}
                style={{width: 45, height: 45, borderRadius: 45, marginTop: 5}}
              />
              <View style={{flexDirection: 'column', marginLeft: 15}}>
                <Text
                  style={{
                    color: colors.black,
                    fontFamily: 'Poppins-SemiBold',
                    fontSize: RFValue(14),
                  }}>
                  {route?.params?.technician?.fullName}
                </Text>
                <Text
                  style={{
                    color: colors.container3,
                    fontFamily: 'Poppins-Regular',
                    fontSize: 12,
                  }}>
                  {route?.params?.technician?.address}
                </Text>
                <Text
                  style={{
                    color: colors.container3,
                    fontFamily: 'Poppins-Regular',
                    fontSize: 12,
                  }}>
                  {route?.params?.technician?.userId}
                </Text>
              </View>
            </View>

            <View style={{flexDirection: 'row', marginTop: 8}}>
              <TouchableOpacity
                onPress={() => {
                  Linking.openURL(
                    `whatsapp://send?text=hello ka,apakah saya terhubung dengan ${route?.params?.technician?.fullName}&phone=${route?.params?.technician?.phone}`,
                  );
                }}
                style={{
                  borderWidth: 1,
                  width: 40,
                  height: 40,
                  borderColor: colors.primary,
                  borderRadius: 40,
                  marginRight: 10,
                }}>
                <Icons
                  name="phone"
                  size={22}
                  color={colors.primary}
                  style={{
                    alignItems: 'center',
                    alignSelf: 'center',
                    marginTop: 10,
                  }}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default TrackingScreen;

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    height: 400,
    width: 400,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});
