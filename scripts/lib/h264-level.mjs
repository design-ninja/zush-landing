// iPhones and iPads refuse H.264 above level 5.2: Safari shows a black frame
// with a crossed-out play button. Macs decode it, so the problem is invisible
// on desktop and in the iOS Simulator.
export const MAX_H264_LEVEL = 52;

/** Level from the `avcC` box of an MP4 (52 means 5.2), or undefined if it is not H.264. */
export function h264Level(buffer) {
  const box = buffer.indexOf('avcC');
  return box === -1 ? undefined : buffer[box + 7];
}
