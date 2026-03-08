import { Alert } from 'react-native';
import { deleteAsset } from '../../src/utils/deleteAsset';
import CameraRoll from '@react-native-camera-roll/camera-roll';
import type { MediaAsset } from '../../src/types/media';

const mockDeletePhotos = CameraRoll.deletePhotos as jest.MockedFunction<
  typeof CameraRoll.deletePhotos
>;

jest.spyOn(Alert, 'alert').mockImplementation(() => {});

const asset: MediaAsset = {
  id: 'file://photo.jpg',
  uri: 'file://photo.jpg',
  filename: 'photo.jpg',
  mediaType: 'photo',
  duration: 0,
  width: 100,
  height: 100,
  creationTime: 0,
};

describe('deleteAsset', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns true on success', async () => {
    mockDeletePhotos.mockResolvedValueOnce(undefined);
    const result = await deleteAsset(asset);
    expect(result).toBe(true);
    expect(mockDeletePhotos).toHaveBeenCalledWith([asset.uri]);
  });

  it('returns false and shows alert on error', async () => {
    mockDeletePhotos.mockRejectedValueOnce(new Error('Permission denied'));
    const result = await deleteAsset(asset);
    expect(result).toBe(false);
    expect(Alert.alert).toHaveBeenCalled();
  });
});
