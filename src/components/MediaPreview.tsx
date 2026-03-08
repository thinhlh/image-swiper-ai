import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Video from 'react-native-video';
import { isVideo } from '../utils/mediaTypeHelpers';
import { formatDuration } from '../utils/formatDuration';
import type { MediaAsset } from '../types/media';

interface MediaPreviewProps {
  asset: MediaAsset;
  isSwiping: boolean;
}

export function MediaPreview({ asset, isSwiping }: MediaPreviewProps) {
  if (isVideo(asset)) {
    return <VideoPreview asset={asset} isSwiping={isSwiping} />;
  }
  return <PhotoPreview asset={asset} />;
}

function PhotoPreview({ asset }: { asset: MediaAsset }) {
  return (
    <Image
      source={{ uri: asset.uri }}
      style={styles.media}
      resizeMode="cover"
      testID="photo-preview"
    />
  );
}

function VideoPreview({ asset, isSwiping }: { asset: MediaAsset; isSwiping: boolean }) {
  return (
    <View style={styles.videoContainer} testID="video-preview">
      <Video
        source={{ uri: asset.uri }}
        style={styles.media}
        resizeMode="cover"
        muted
        repeat
        paused={isSwiping}
      />
      {asset.duration > 0 && (
        <View style={styles.durationBadge}>
          <Text style={styles.durationText}>{formatDuration(asset.duration)}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  media: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
  },
  videoContainer: {
    width: '100%',
    height: '100%',
  },
  durationBadge: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  durationText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
});
