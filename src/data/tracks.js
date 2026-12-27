import siteData from './site.json';

const TRACK_VISUAL_PRESETS = {
  creative: {
    accentBg: 'from-[#EEF3FF] via-[#E5EEFD] to-[#D6E4FA]',
    pillColor: 'bg-[#E3ECFF] text-[#2F57C9]',
    badgeBg: 'bg-[#315EFE]',
  },
  workflow: {
    accentBg: 'from-[#EEF3FA] via-[#E3EBF6] to-[#D5E1F1]',
    pillColor: 'bg-[#E8EEF8] text-[#2B4478]',
    badgeBg: 'bg-[#3B5387]',
  },
  gaming: {
    accentBg: 'from-[#F1EEFF] via-[#E8E4FD] to-[#DDD7FA]',
    pillColor: 'bg-[#ECE8FF] text-[#5444DC]',
    badgeBg: 'bg-[#5B4CE6]',
  },
  companion: {
    accentBg: 'from-[#EAF8FA] via-[#E1F2F8] to-[#D3EAF5]',
    pillColor: 'bg-[#DFF5F9] text-[#0E7490]',
    badgeBg: 'bg-[#0E94B8]',
  },
};

export const SCENARIO_TRACKS = (siteData.tracks || []).map((t) => ({
  ...t,
  ...(TRACK_VISUAL_PRESETS[t.slug] || TRACK_VISUAL_PRESETS.workflow),
}));

export function getTrackBySlug(slug) {
  return SCENARIO_TRACKS.find((t) => t.slug === slug) || null;
}

export function getTrackByCategoryName(categoryName) {
  return (
    SCENARIO_TRACKS.find((t) => t.name === categoryName) || SCENARIO_TRACKS[1]
  );
}
