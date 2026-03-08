import { useMemo } from 'react';
import { useMedia } from '../context/MediaContext';
import { formatBytes } from '../utils/formatBytes';

export function useStorageInfo() {
  const { assets, currentIndex } = useMedia();

  const totalBytes = useMemo(
    () => assets.reduce((sum, a) => sum + (a.fileSize ?? 0), 0),
    [assets]
  );

  const reviewedCount = currentIndex;
  const remainingCount = Math.max(0, assets.length - currentIndex);

  return {
    totalFormatted: formatBytes(totalBytes),
    reviewedCount,
    remainingCount,
  };
}
