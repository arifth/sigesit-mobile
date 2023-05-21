// import library
import React from 'react';
import { StyleSheet } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';
// import styles
import colors from '../../styles/colors';

// main function
const LoadingComp = ({ loading }) => {
  // main return
  return (
    <Spinner
      visible={loading}
      textContent={'Harap tunggu...'}
      color={colors.primary}
      textStyle={{ fontFamily: 'Poppins-Regular', color: colors.white, fontSize: 12, }}
    />
  )
}

export default LoadingComp;

// styles
const styles = StyleSheet.create({});

