import React, { createContext, useCallback, useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { check, request, PERMISSIONS, RESULTS, type Permission } from 'react-native-permissions';

type PermissionStatus = 'undetermined' | 'granted' | 'denied';

interface PermissionContextValue {
  status: PermissionStatus;
  canAskAgain: boolean;
  requestPermission: () => Promise<void>;
}

export const PermissionContext = createContext<PermissionContextValue>({
  status: 'undetermined',
  canAskAgain: true,
  requestPermission: async () => {},
});

const PHOTO_PERMISSION: Permission =
  Platform.OS === 'ios'
    ? PERMISSIONS.IOS.PHOTO_LIBRARY
    : PERMISSIONS.ANDROID.READ_MEDIA_IMAGES;

function mapResult(result: string): { status: PermissionStatus; canAskAgain: boolean } {
  switch (result) {
    case RESULTS.GRANTED:
    case RESULTS.LIMITED:
      return { status: 'granted', canAskAgain: false };
    case RESULTS.DENIED:
      return { status: 'undetermined', canAskAgain: true };
    case RESULTS.BLOCKED:
      return { status: 'denied', canAskAgain: false };
    default:
      return { status: 'undetermined', canAskAgain: true };
  }
}

export function PermissionProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<PermissionStatus>('undetermined');
  const [canAskAgain, setCanAskAgain] = useState(true);

  useEffect(() => {
    check(PHOTO_PERMISSION).then((result) => {
      const mapped = mapResult(result);
      setStatus(mapped.status);
      setCanAskAgain(mapped.canAskAgain);
    });
  }, []);

  const requestPermission = useCallback(async () => {
    const result = await request(PHOTO_PERMISSION);
    const mapped = mapResult(result);
    setStatus(mapped.status);
    setCanAskAgain(mapped.canAskAgain);
  }, []);

  return (
    <PermissionContext.Provider value={{ status, canAskAgain, requestPermission }}>
      {children}
    </PermissionContext.Provider>
  );
}
