export const PERMISSIONS = {
  IOS: {
    PHOTO_LIBRARY: 'ios.permission.PHOTO_LIBRARY',
  },
  ANDROID: {
    READ_MEDIA_IMAGES: 'android.permission.READ_MEDIA_IMAGES',
  },
};

export const RESULTS = {
  UNAVAILABLE: 'unavailable',
  BLOCKED: 'blocked',
  DENIED: 'denied',
  GRANTED: 'granted',
  LIMITED: 'limited',
};

export const check = jest.fn();
export const request = jest.fn();
