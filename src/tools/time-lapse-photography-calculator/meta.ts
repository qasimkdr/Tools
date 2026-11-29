import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "time-lapse-photography-calculator",
  name: "Time-Lapse Calculator",
  title: "Time-Lapse Calculator: Interval, Clip Length, Photos",
  description: "Plan a time-lapse: the shooting interval for your event and clip length, or the clip length or shooting time from an interval, with photo count and storage.",
  short: "Time-lapse interval, clip length or shooting time, photos, speed-up and storage.",
  category: "science",
  primaryKw: "time lapse photography calculator",
  keywords: ["time lapse calculator", "timelapse interval calculator", "time lapse interval", "how many photos for a time lapse", "time lapse video length", "intervalometer calculator"],
  related: ["timecode-calculator", "hours-calculator", "aspect-ratio-calculator", "speed-calculator"],
  sources: [
    { name: "PhotoPills: Time-lapse calculator", url: "https://www.photopills.com/calculators/timelapse" },
    { name: "Expert Photography: How to use a time-lapse interval calculator", url: "https://expertphotography.com/time-lapse-calculator" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-21T09:10:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-21",
  updated: "2026-12-21",
  icon: "⏱️",
};
export default meta;
