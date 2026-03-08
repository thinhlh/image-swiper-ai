import type { PhotoIdentifier } from '@react-native-camera-roll/camera-roll';
import type { SwipeDirection } from './gesture';

export interface MediaAsset {
  id: string;
  uri: string;
  filename: string;
  mediaType: 'photo' | 'video';
  duration: number;
  width: number;
  height: number;
  creationTime: number;
  fileSize?: number;
}

export function mapEdgeToAsset(edge: PhotoIdentifier): MediaAsset {
  const node = edge.node;
  return {
    id: node.image.uri,
    uri: node.image.uri,
    filename: node.image.filename ?? '',
    mediaType: node.type === 'video' ? 'video' : 'photo',
    duration: node.image.playableDuration ?? 0,
    width: node.image.width,
    height: node.image.height,
    creationTime: node.timestamp,
    fileSize: node.image.fileSize ?? undefined,
  };
}

export interface PagedMediaResult {
  assets: MediaAsset[];
  endCursor: string;
  hasNextPage: boolean;
  totalCount: number;
}

export interface MediaContextState {
  assets: MediaAsset[];
  currentIndex: number;
  totalCount: number;
  isLoading: boolean;
  hasNextPage: boolean;
  advance: (direction: SwipeDirection) => Promise<void>;
  loadNextPage: () => Promise<void>;
}
