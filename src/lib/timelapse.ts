/** Time-lapse photography. Pure functions. Frames = clip seconds × fps; interval = event seconds ÷ frames. */
export const frames = (clipSec: number, fps: number) => Math.round(clipSec * fps);
export const intervalFor = (eventSec: number, nFrames: number) => (nFrames > 1 ? eventSec / nFrames : NaN);
export const eventFor = (nFrames: number, intervalSec: number) => nFrames * intervalSec;
export const clipFor = (eventSec: number, intervalSec: number, fps: number) => eventSec / intervalSec / fps;
/** Speed-up factor: real seconds per second of video. */
export const speedUp = (intervalSec: number, fps: number) => intervalSec * fps;
export const storageGB = (nFrames: number, mbPerShot: number) => (nFrames * mbPerShot) / 1000;
