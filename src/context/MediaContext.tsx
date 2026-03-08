import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import CameraRoll from '@react-native-camera-roll/camera-roll';
import { deleteAsset } from '../utils/deleteAsset';
import { mapEdgeToAsset } from '../types/media';
import type { MediaAsset, MediaContextState } from '../types/media';
import type { SwipeDirection } from '../types/gesture';

const PAGE_SIZE = 50;
const PREFETCH_THRESHOLD = 10;

const MediaContext = createContext<MediaContextState>({
  assets: [],
  currentIndex: 0,
  totalCount: 0,
  isLoading: false,
  hasNextPage: false,
  advance: async () => {},
  loadNextPage: async () => {},
});

export function useMedia(): MediaContextState {
  return useContext(MediaContext);
}

export function MediaProvider({ children }: { children: React.ReactNode }) {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [hasNextPage, setHasNextPage] = useState(true);
  const cursorRef = useRef<string | undefined>(undefined);
  const isFetchingRef = useRef(false);

  const loadNextPage = useCallback(async () => {
    if (isFetchingRef.current || !hasNextPage) return;
    isFetchingRef.current = true;
    setIsLoading(true);

    try {
      const result = await CameraRoll.getPhotos({
        first: PAGE_SIZE,
        after: cursorRef.current,
        assetType: 'All',
      });

      // CameraRoll returns newest-first by default; reverse to get oldest-first
      const newAssets = [...result.edges].reverse().map(mapEdgeToAsset);

      cursorRef.current = result.page_info.end_cursor;
      setHasNextPage(result.page_info.has_next_page);
      // totalCount is not provided by CameraRoll; approximate with loaded count
      setTotalCount((prev) => prev + newAssets.length);
      setAssets((prev) => [...prev, ...newAssets]);
    } finally {
      setIsLoading(false);
      isFetchingRef.current = false;
    }
  }, [hasNextPage]);

  // Initial load
  useEffect(() => {
    loadNextPage();
  }, []);

  const advance = useCallback(
    async (direction: SwipeDirection) => {
      if (direction === 'right') {
        const assetToDelete = assets[currentIndex];
        if (assetToDelete) {
          await deleteAsset(assetToDelete);
        }
      }

      setCurrentIndex((prev) => {
        const next = prev + 1;
        if (next >= assets.length - PREFETCH_THRESHOLD && hasNextPage) {
          loadNextPage();
        }
        return next;
      });
    },
    [assets, currentIndex, hasNextPage, loadNextPage]
  );

  return (
    <MediaContext.Provider
      value={{ assets, currentIndex, totalCount, isLoading, hasNextPage, advance, loadNextPage }}
    >
      {children}
    </MediaContext.Provider>
  );
}
