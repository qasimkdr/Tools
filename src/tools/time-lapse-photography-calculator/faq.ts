export const faq = [
  { q: "How do I calculate a time-lapse interval?", a: "Work out how many photos the clip needs (clip length in seconds × frame rate), then divide the event's duration by that number. A 45-second clip at 24 fps needs 1,080 photos; over 4 hours (14,400 s) that's one photo every 13.3 seconds." },
  { q: "How many photos do I need for a time-lapse?", a: "Seconds of finished video × frames per second. A 20-second clip at 24 fps needs 480 photos; at 30 fps, 600." },
  { q: "How long will my time-lapse video be?", a: "Divide the shooting time by the interval to get the number of photos, then divide by the frame rate. Shooting for 2 hours at a 5-second interval gives 1,440 photos, or 60 seconds of video at 24 fps." },
  { q: "What frame rate should I use?", a: "24 fps gives a film look and needs the fewest photos; 25 fps is the PAL standard; 30 fps is common for online video. Higher frame rates need more photos for the same clip length." },
  { q: "What is the speed-up of a time-lapse?", a: "Interval × frame rate. A 5-second interval played at 24 fps shows 120 seconds of real time per second of video, a 120× speed-up." },
  { q: "How much memory card space do I need?", a: "Number of photos × file size. 1,080 RAW files of about 25 MB each need roughly 27 GB, so bring a larger card or shoot JPEG if space is tight." },
  { q: "Can the exposure be longer than the interval?", a: "No. The camera needs time to expose and save each frame, so keep the shutter time shorter than the interval, with a margin for writing to the card." },
];
