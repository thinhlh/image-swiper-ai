import { Alert } from 'react-native';
import CameraRoll from '@react-native-camera-roll/camera-roll';
import type { MediaAsset } from '../types/media';

export async function deleteAsset(asset: MediaAsset): Promise<boolean> {
  try {
    await CameraRoll.deletePhotos([asset.uri]);
    return true;
  } catch (error) {
    Alert.alert('Error', 'Something went wrong while deleting this item.', [{ text: 'OK' }]);
    return false;
  }
}
