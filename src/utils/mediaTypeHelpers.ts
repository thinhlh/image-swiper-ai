import type { MediaAsset } from '../types/media';

export function isVideo(asset: MediaAsset): boolean {
  return asset.mediaType === 'video';
}

export function isPhoto(asset: MediaAsset): boolean {
  return asset.mediaType === 'photo';
}
