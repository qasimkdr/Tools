import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "subwoofer-case-calculator",
  name: "Subwoofer Box Calculator",
  title: "Subwoofer Box Calculator: Volume, Port Length, Cut List",
  description: "Find a subwoofer box's net volume from its size, port length for any tuning (round or slot), a cut list, and sealed or ported box size from Thiele/Small specs.",
  short: "Sub box net volume, port length for your tuning, cut list and T/S box sizing.",
  category: "science",
  primaryKw: "subwoofer case calculator",
  keywords: ["subwoofer box calculator", "sub box volume calculator", "port length calculator", "ported box calculator", "slot port calculator", "sealed box calculator", "speaker box calculator"],
  related: ["volume-calculator", "board-foot-calculator", "ohms-law-calculator", "wire-size-calculator", "watts-to-amps-calculator"],
  sources: [
    { name: "MTX Audio: Car subwoofer enclosure construction guide", url: "https://international.mtx.com/enclosure_construction" },
    { name: "AJ Design: Subwoofer port length (vent) equations", url: "https://www.ajdesigner.com/subwoofer-vent/" },
    { name: "DIY Loudspeaker Design: Vented box cookbook formulas", url: "https://sites.google.com/site/diyloudspeakerdesign/home/box-design/cookbook-box-design/vented-boxes" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-10T18:28:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-10",
  updated: "2026-12-10",
  icon: "🔊",
};
export default meta;
