import React from 'react';
import { ArrowRight } from 'lucide-react';

const IMPACT_METRICS = [
  {
    number: '12+',
    label: '精选场景配方',
    sub: '覆盖创作 · 办公 · 电竞 · 陪伴',
    featured: true,
  },
  {
    number: '3 场',
    label: '线下共创局',
    sub: '现场刷机实测 → 线上开源合入',
    featured: false,
  },
  {
    number: '100%',
    label: '端侧隐私与开源',
    sub: '音视频流本机闭环零上传',
    featured: false,
  },
  {
    number: '0 成本',
    label: '后端部署开销',
    sub: '纯静态 JSON 驱动 · 秒级 Fork',
    featured: false,
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Upper Hero Sky Stage (matches openbmb.cn hero canvas + luminous arc + 3D cobalt/cyan prism bars) */}
      <div className="bmb-hero-canvas relative overflow-hidden border-b border-[#E3ECF9] pt-14 pb-20 sm:pt-24 sm:pb-28">
        {/* Sweeping Luminous Arc SVG (inspired by openbmb.cn /images/hero-home-arc.svg) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 560"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          preserveAspectRatio="xMidYMax slice"
        >
          <defs>
            <linearGradient id="bmbArc" x1="120" y1="40" x2="1280" y2="500" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#92CAFF" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="prismCobalt" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#2B59F5" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#6AA7FF" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="prismCyan" x1="0" y1="0" x2="1" y2="0.3">
              <stop offset="0%" stopColor="#5BE2F8" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#C4E6FF" stopOpacity="0.32" />
            </linearGradient>
            <linearGradient id="prismIce" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#BFD5FA" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#EEF5FF" stopOpacity="0.18" />
            </linearGradient>
          </defs>

          {/* Luminous Sweeping Orbital Arc */}
          <path
            d="M80 -20 C 260 360, 740 470, 1420 420"
            stroke="url(#bmbArc)"
            strokeWidth="3"
          />
          <path
            d="M140 -40 C 330 340, 790 450, 1460 395"
            stroke="#FFFFFF"
            strokeOpacity="0.6"
            strokeWidth="22"
            style={{ filter: 'blur(12px)' }}
          />

          {/* Left Translucent 3D Prism Blocks (OpenBMB Hero Architectural Signature) */}
          <g opacity="0.82">
            <polygon points="-20,390 190,375 190,412 -20,432" fill="url(#prismIce)" />
            <polygon points="-20,428 245,404 245,446 -20,476" fill="url(#prismCobalt)" />
            <polygon points="95,442 430,414 430,454 95,490" fill="url(#prismCyan)" />
            <polygon points="-20,476 310,446 310,486 -20,526" fill="url(#prismIce)" />
            <polygon points="-20,492 145,472 145,522 -20,552" fill="url(#prismCobalt)" />
          </g>

          {/* Right Translucent 3D Prism Blocks */}
          <g opacity="0.72">
            <polygon points="1040,415 1460,382 1460,416 1040,445" fill="url(#prismIce)" />
            <polygon points="940,446 1460,410 1460,446 940,478" fill="url(#prismCyan)" />
            <polygon points="1110,474 1460,444 1460,488 1110,514" fill="url(#prismIce)" />
          </g>
        </svg>

        <div className="relative z-10 mx-auto max-w-[1250px] px-4 sm:px-8">
          <div className="mx-auto max-w-4xl text-center">
            {/* Subtle OpenBMB Model Pill */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C6D7F5] bg-white/80 px-4 py-1.5 text-xs font-medium text-[#3B4E8F] shadow-sm backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#315EFE]" />
              <span className="font-display tracking-wide text-[#27417B]">
                MiniCPM-o 5.5
              </span>
              <span className="text-[#B6C3DC]">·</span>
              <span className="text-[#59688A]">全双工端侧场景配方展厅</span>
            </div>

            {/* Hero Main Title (OpenBMB Metallic Slate-Cobalt Gradient) */}
            <h1 className="bmb-hero-title text-4xl font-semibold tracking-[0.02em] sm:text-5xl md:text-[64px] md:leading-[1.24]">
              给端侧 AI 装上“眼力见”
            </h1>

            {/* English Display Sub-line (matching OpenBMB's "Big Models for Everyone" rhythm) */}
            <p className="mt-3 font-display text-base tracking-[0.03em] text-[#697BA7] sm:text-xl">
              DuFlex Recipes for <span className="font-medium text-[#3F60A8]">Full-Duplex Edge Intelligence</span>
            </p>

            {/* Chinese Subtitle */}
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#464C5E] sm:text-base sm:leading-8">
              面向 <span className="font-medium text-[#20293D]">MiniCPM-o 5.5</span> 与{' '}
              <span className="font-medium text-[#2F57C9]">DuFlex</span>{' '}
              范式的开源场景配方库。探索全双工交互的“静默”与“干预”边界，连接线下共创与线上沉淀。
            </p>

            {/* Twin 999px Capsule Buttons (exact openbmb.cn Hero button pair) */}
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:mt-11 sm:flex-row sm:gap-5">
              <a
                href="#recipes"
                className="bmb-btn-primary group inline-flex h-[52px] w-full items-center justify-center gap-3 whitespace-nowrap rounded-full px-8 text-base font-medium text-white transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99] sm:h-[54px] sm:w-auto sm:min-w-[244px] sm:text-[17px]"
              >
                <span>探索场景配方</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#archive"
                className="group inline-flex h-[52px] w-full items-center justify-center gap-3 whitespace-nowrap rounded-full border-[1.5px] border-[#3A5CE4] bg-white/80 px-8 text-base font-medium text-[#2F57C9] shadow-bmb-secondary backdrop-blur-sm transition-all duration-200 hover:scale-[1.02] hover:bg-white sm:h-[54px] sm:w-auto sm:min-w-[244px] sm:text-[17px]"
              >
                <span>报名北京线下共创</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Community Impact Data Strip (modeled directly on openbmb.cn "OpenBMB 开源数据看板" Bento Cards) */}
      <div className="relative z-20 mx-auto -mt-10 max-w-[1250px] px-4 sm:-mt-12 sm:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_METRICS.map((item) => (
            <div
              key={item.label}
              className={`rounded-[26px] p-6 shadow-bmb-card transition-transform duration-200 hover:-translate-y-0.5 ${
                item.featured
                  ? 'bmb-featured-stat border border-white/80 backdrop-blur-md'
                  : 'border border-white bg-white'
              }`}
            >
              <div className="font-display text-3xl font-medium tracking-tight text-[#0C0D15] tabular-nums sm:text-[36px] sm:leading-[44px]">
                {item.number}
              </div>
              <div className="mt-2 text-[15px] font-medium text-[#20293D]">
                {item.label}
              </div>
              <div className="mt-1 text-xs text-[#757F9C]">{item.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
