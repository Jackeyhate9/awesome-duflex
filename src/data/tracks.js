/**
 * 四大 DuFlex 场景赛道元数据（用于一级首页赛道矩阵与二级场景专题页）
 */
export const SCENARIO_TRACKS = [
  {
    slug: 'creative',
    name: '内容创作',
    enLabel: 'CREATIVE STUDIO',
    shortDesc: '保护视听心流，绝不抢耳道；仅在反复卡点叹气时递上备选切片。',
    principle:
      '创作场景的第一铁律是“听觉与视觉零抢占”。时间轴顺畅滚动与母带监听期间物理闭嘴；只在创作者反复回放卡壳时做 ≤3.5 秒的极轻声提示，把重活交给后台本地素材索引。',
    accentBg: 'from-[#EEF3FF] via-[#E5EEFD] to-[#D6E4FA]',
    pillColor: 'bg-[#E3ECFF] text-[#2F57C9]',
    badgeBg: 'bg-[#315EFE]',
  },
  {
    slug: 'workflow',
    name: '效率办公',
    enLabel: 'DEEP WORKFLOW',
    shortDesc: '心流编码与会议旁听全程隐形；钻牛角尖报错或被突然点名时秒级救场。',
    principle:
      '拒绝传统番茄钟与弹窗助手的粗暴打断。通过终端状态码、键盘节奏与声纹点名检测，在顺畅工作时彻底隐身，在连续报错抓狂或会议盲区时递上精准提纲。',
    accentBg: 'from-[#EEF3FA] via-[#E3EBF6] to-[#D5E1F1]',
    pillColor: 'bg-[#E8EEF8] text-[#2B4478]',
    badgeBg: 'bg-[#3B5387]',
  },
  {
    slug: 'gaming',
    name: '游戏娱乐',
    enLabel: 'TACTICAL GAMING',
    shortDesc: '高 APM 对线团战期物理锁死输出；精准利用黑屏复活与回城空窗 3 秒复盘。',
    principle:
      '丝血操作时多说一个字都是负面体验。依托端侧低延迟帧级画面感知，高强度战斗期 100% 锁死语音与弹窗，仅在灰度黑屏或泉水读条空窗一针见血复盘失误。',
    accentBg: 'from-[#F1EEFF] via-[#E8E4FD] to-[#DDD7FA]',
    pillColor: 'bg-[#ECE8FF] text-[#5444DC]',
    badgeBg: 'bg-[#5B4CE6]',
  },
  {
    slug: 'companion',
    name: '生活陪伴',
    enLabel: 'AMBIENT COMPANION',
    shortDesc: '免唤醒词自然守候，区分“怡然自得的安静”与“需要搭话的轻叹”。',
    principle:
      '真正的陪伴既不需要生硬的“嘿，小X”唤醒词，更不能没话找话。全天候纯离线声学状态机在看电视、午休时安静守候，仅在落寞叹息或轻声自语时温和接话。',
    accentBg: 'from-[#EAF8FA] via-[#E1F2F8] to-[#D3EAF5]',
    pillColor: 'bg-[#DFF5F9] text-[#0E7490]',
    badgeBg: 'bg-[#0E94B8]',
  },
];

export function getTrackBySlug(slug) {
  return SCENARIO_TRACKS.find((t) => t.slug === slug) || null;
}

export function getTrackByCategoryName(categoryName) {
  return SCENARIO_TRACKS.find((t) => t.name === categoryName) || SCENARIO_TRACKS[1];
}
