import { isPhoto, isVideo } from '../../src/utils/mediaTypeHelpers';
import type { MediaAsset } from '../../src/types/media';

const makeAsset = (mediaType: 'photo' | 'video'): MediaAsset => ({
  id: '1',
  uri: 'file://test.jpg',
  filename: 'test.jpg',
  mediaType,
  duration: 0,
  width: 100,
  height: 100,
  creationTime: 0,
});

describe('isVideo', () => {
  it('returns true for video assets', () => {
    expect(isVideo(makeAsset('video'))).toBe(true);
  });

  it('returns false for photo assets', () => {
    expect(isVideo(makeAsset('photo'))).toBe(false);
  });
});

describe('isPhoto', () => {
  it('returns true for photo assets', () => {
    expect(isPhoto(makeAsset('photo'))).toBe(true);
  });

  it('returns false for video assets', () => {
    expect(isPhoto(makeAsset('video'))).toBe(false);
  });
});
