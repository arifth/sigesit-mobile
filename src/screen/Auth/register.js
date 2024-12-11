import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import StepIndicator from 'react-native-step-indicator';
import DataStep1 from '../../containers/DataStep1';
import DataStep2 from '../../containers/DataStep2';
import colors from '../../styles/colors';

const RegisterScreen = ({navigation}) => {
  const [currentPosition, setCurrentPosition] = useState(0);

  // view container step
  const Step1 = () => {
    return <DataStep1 currentNext={() => setCurrentPosition(1)} />;
  };
  const Step2 = () => {
    return (
      <DataStep2
        currenBack={() => setCurrentPosition(0)}
        navigation={navigation}
      />
    );
  };

  // view page
  const ViewPage = () => {
    if (currentPosition === 0) {
      return <Step1 />;
    } else if (currentPosition === 1) {
      return <Step2 />;
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={{marginTop: 23}}>
          <StepIndicator
            customStyles={customStyles}
            currentPosition={currentPosition}
            stepCount={2}
          />
        </View>
        <View>
          {/* view page */}
          <ViewPage />
        </View>
      </ScrollView>
    </View>
  );
};

export default RegisterScreen;

// custom style step
const customStyles = {
  stepIndicatorSize: 28,
  currentStepIndicatorSize: 28,
  separatorStrokeWidth: 1,
  currentStepStrokeWidth: 1,
  stepStrokeCurrentColor: colors.primary,
  stepStrokeWidth: 1,
  stepStrokeFinishedColor: colors.primary,
  stepStrokeUnFinishedColor: colors.primary,
  separatorFinishedColor: colors.primary,
  separatorUnFinishedColor: colors.primary,
  stepIndicatorFinishedColor: colors.white,
  stepIndicatorUnFinishedColor: colors.white,
  stepIndicatorCurrentColor: colors.primary,
  stepIndicatorLabelFontSize: 12,
  currentStepIndicatorLabelFontSize: 12,
  stepIndicatorLabelCurrentColor: colors.white,
  stepIndicatorLabelFinishedColor: colors.primary,
  stepIndicatorLabelUnFinishedColor: colors.primary,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
});
