import * as ImagePicker from 'expo-image-picker';
import {Alert} from 'react-native';

/**
 * Pick an image from the device gallery.
 * @param {object} options - Optional overrides for ImagePicker options
 * @returns {Promise<string|null>} URI of selected image or null if cancelled
 */
export const pickImageFromGallery = async (options = {}) => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.8,
    ...options,
  });

  if (!result.canceled && result.assets && result.assets.length > 0) {
    return result.assets[0].uri;
  }
  return null;
};

/**
 * Take a photo using the device camera.
 * Requests camera permission first via requestCameraPermissionsAsync.
 * @param {object} options - Optional overrides for ImagePicker options
 * @returns {Promise<string|null>} URI of captured image or null if cancelled/denied
 */
export const takePhotoWithCamera = async (options = {}) => {
  const {status} = await ImagePicker.requestCameraPermissionsAsync();
  if (status !== 'granted') {
    Alert.alert(
      'Izin Kamera Diperlukan',
      'Aplikasi membutuhkan akses kamera untuk mengambil foto.',
    );
    return null;
  }

  const result = await ImagePicker.launchCameraAsync({
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.8,
    ...options,
  });

  if (!result.canceled && result.assets && result.assets.length > 0) {
    return result.assets[0].uri;
  }
  return null;
};
