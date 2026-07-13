require('dotenv').config();

module.exports = {
  name: 'sigesit',
  slug: 'sigesit',
  version: '1.0.0',
  orientation: 'portrait',
  scheme: 'sigesit',
  userInterfaceStyle: 'light',
  assetBundlePatterns: ['**/*'],
  ios: {
    supportsTablet: false,
    bundleIdentifier: 'com.sigesit',
  },
  android: {
    adaptiveIcon: {
      backgroundColor: '#ffffff',
    },
    package: 'com.sigesit',
    minSdkVersion: 24,
    permissions: [
      'CAMERA',
      'ACCESS_FINE_LOCATION',
      'ACCESS_COARSE_LOCATION',
      'READ_EXTERNAL_STORAGE',
    ],
  },
  plugins: ['expo-font', 'expo-camera', 'expo-image-picker', 'expo-location'],
  extra: {
    APP_ENV: process.env.APP_ENV,
    URL_SOCKET: process.env.URL_SOCKET,
    eas: {
      projectId: 'YOUR_EAS_PROJECT_ID',
    },
  },
};
