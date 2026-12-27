import React, { useEffect, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Layers,
  Sparkles,
  VolumeX,
} from 'lucide-react';
import OpenBMBMark from './OpenBMBMark.jsx';
import { sanitizeUrl } from '../utils/urlSafety.js';

/**
 * OpenBMB Official Editorial Use-Case Cover Palettes
 * (modeled directly on openbmb.cn "最新动态" pastel isometric cards)
 */
const CATEGORY_THEMES = {
  内容创作: {
    canvas: 'from-[#EEF3FF] via-[#E5EEFD] to-[#D6E4FA]',
    badgeBg: 'bg-[#315EFE]',
    badgeText: 'CREATIVE · 15S',
    cubeTop: '#DCE8FF',
    cubeLeft: '#5B84F7',
    cubeRight: '#315EFE',
    accentRing: '#00D3ED',
  },
  游戏娱乐: {
    canvas: 'from-[#F1EEFF] via-[#E8E4FD] to-[#DDD7FA]',
    badgeBg: 'bg-[#5B4CE6]',
    badgeText: 'GAMING · 15S',
    cubeTop: '#E5E0FF',
    cubeLeft: '#7C6EF2',
    cubeRight: '#5444DC',
    accentRing: '#315EFE',
  },
  生活陪伴: {
    canvas: 'from-[#EAF8FA] via-[#E1F2F8] to-[#D3EAF5]',
    badgeBg: 'bg-[#0E94B8]',
    badgeText: 'COMPANION · 15S',
    cubeTop: '#D9F5FA',
    cubeLeft: '#35C2DF',
    cubeRight: '#149BB8',
    accentRing: '#315EFE',
  },
  效率办公: {
    canvas: 'from-[#EEF3FA] via-[#E3EBF6] to-[#D5E1F1]',
    badgeBg: 'bg-[#3B5387]',
    badgeText: 'WORKFLOW · 15S',
    cubeTop: '#E2ECFA',
    cubeLeft: '#6485C4',
    cubeRight: '#3B5896',
    accentRing: '#00D3ED',
  },
};

export default function RecipeCard({ recipe, onSelect }) {
  const [imgError, setImgError] = useState(false);
  const rawCover = sanitizeUrl(recipe.coverImage, '');
  const hasValidCover = Boolean(rawCover) && !imgError;

  useEffect(() => {
    setImgError(false);
  }, [rawCover]);

  const theme =
    CATEGORY_THEMES[recipe.category] || CATEGORY_THEMES['效率办公'];

  return (
    <article
      onClick={() => onSelect(recipe)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(recipe);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`查看配方详情：${recipe.title}`}
      className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] border border-white bg-white p-3.5 shadow-bmb-card transition-all duration-300 hover:-translate-y-1 hover:shadow-bmb-hover focus:outline-none focus:ring-2 focus:ring-[#315EFE]/40"
    >
      <div>
        {/* Top Cover Thumbnail (OpenBMB 22px inner rounded artwork container, zero broken-image fallback) */}
        <div className="relative h-40 w-full overflow-hidden rounded-[22px]">
          {hasValidCover ? (
            <img
              src={rawCover}
              alt={recipe.title}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div
              className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br p-4 ${theme.canvas}`}
            >
              {/* Soft radial highlight (exact openbmb.cn news thumbnail radial highlight) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-8 -top-10 h-36 w-48 rounded-full bg-white/75 blur-xl"
              />

              {/* Top-left OpenBMB mini mark + USE CASE tag */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <OpenBMBMark className="h-4 w-4" />
                  <span className="font-display text-xs font-semibold text-[#333333]">
                    OpenBMB
                  </span>
                  <span
                    className={`ml-1 rounded px-1.5 py-0.5 font-display text-[10px] font-semibold tracking-wider text-white ${theme.badgeBg}`}
                  >
                    {theme.badgeText}
                  </span>
                </div>

                <span className="rounded-md bg-white/80 px-2 py-0.5 text-[11px] font-medium text-[#464C5E] backdrop-blur-sm">
                  {recipe.category}
                </span>
              </div>

              {/* Bottom-left Model Pill & Right Isometric 3D Module SVG (OpenBMB card artwork style) */}
              <div className="relative z-10 flex items-end justify-between">
                <div>
                  <span className="inline-block rounded-md bg-white/85 px-2.5 py-1 font-display text-xs font-semibold text-[#27417B] shadow-sm">
                    {recipe.model}
                  </span>
                  <div className="mt-1.5 font-mono text-[11px] text-[#5B6884]">
                    &lt; Silent Gate → Reflex &gt;
                  </div>
                </div>

                {/* Isometric 3D Duplex Platform Illustration */}
                <svg
                  viewBox="0 0 110 74"
                  fill="none"
                  className="h-16 w-24 shrink-0 transition-transform duration-300 group-hover:scale-105"
                  aria-hidden="true"
                >
                  {/* Base isometric slab */}
                  <polygon points="55,34 100,52 55,70 10,52" fill={theme.cubeTop} />
                  <polygon points="10,52 55,70 55,74 10,56" fill={theme.cubeLeft} />
                  <polygon points="55,70 100,52 100,56 55,74" fill={theme.cubeRight} />
                  {/* Floating glass screen */}
                  <polygon
                    points="34,14 68,26 68,50 34,38"
                    fill="#FFFFFF"
                    fillOpacity="0.9"
                    stroke={theme.cubeLeft}
                    strokeWidth="1.2"
                  />
                  {/* Signal pulse ring */}
                  <circle
                    cx="76"
                    cy="24"
                    r="8"
                    fill={theme.accentRing}
                    fillOpacity="0.18"
                    stroke={theme.accentRing}
                    strokeWidth="1.5"
                  />
                  <circle cx="76" cy="24" r="3" fill={theme.cubeRight} />
                </svg>
              </div>
            </div>
          )}

          {/* If real coverImage is used, keep clean floating category & model pills */}
          {hasValidCover && (
            <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
              <span className="rounded-md bg-white/90 px-2.5 py-0.5 text-xs font-medium text-[#20293D] shadow-sm backdrop-blur-md">
                {recipe.category}
              </span>
              <span className="rounded-md bg-white/90 px-2.5 py-0.5 font-display text-xs font-semibold text-[#2F57C9] shadow-sm backdrop-blur-md">
                {recipe.model}
              </span>
            </div>
          )}
        </div>

        {/* Card Text Body */}
        <div className="px-2.5 pt-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-[19px] font-semibold leading-snug text-[#20293D] transition-colors group-hover:text-[#315EFE]">
              {recipe.title}
            </h3>
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F4F5F7] text-[#757F9C] transition-all group-hover:bg-[#315EFE] group-hover:text-white">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>

          <p className="mt-1 text-xs text-[#757F9C]">{recipe.author}</p>

          {/* Core Tri-State Tags (Visual Highlight in OpenBMB Ice-White Style) */}
          <div className="mt-4 space-y-2 rounded-2xl border border-[#EDF1F8] bg-[#F8FAFD] p-3">
            {/* 1. Silent State */}
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#EAEFF7] text-[#56637E]">
                <VolumeX className="h-3 w-3" />
              </span>
              <div className="text-xs leading-relaxed">
                <span className="mr-1.5 font-semibold text-[#3B4760]">
                  静默态
                </span>
                <span className="text-[#69758F]">
                  {recipe.states?.silent || '心流专注期保持静默'}
                </span>
              </div>
            </div>

            {/* 2. Trigger State */}
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#E3ECFF] text-[#315EFE]">
                <Sparkles className="h-3 w-3" />
              </span>
              <div className="text-xs leading-relaxed">
                <span className="mr-1.5 font-semibold text-[#2F57C9]">
                  触发态
                </span>
                <span className="text-[#20293D]">
                  {recipe.states?.trigger || '捕获关键信号时轻量响应'}
                </span>
              </div>
            </div>

            {/* 3. Background Worker */}
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#E4F7FB] text-[#0891B2]">
                <Layers className="h-3 w-3" />
              </span>
              <div className="text-xs leading-relaxed">
                <span className="mr-1.5 font-semibold text-[#0E7490]">
                  后台态
                </span>
                <span className="text-[#5C6984]">
                  {recipe.states?.background || 'CPMo-Desktop 后台静默处理'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Meta */}
      <div className="mx-2.5 mb-1.5 mt-4 flex items-center justify-between border-t border-[#F0F3F8] pt-3 text-xs">
        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#F4F5F7] px-2.5 py-1 font-medium text-[#757F9C]">
          <Activity className="h-3.5 w-3.5 text-[#315EFE]" />
          {recipe.latency || '端侧低延迟'}
        </span>
        <span className="font-medium text-[#2F57C9] transition-transform group-hover:translate-x-0.5">
          配置与演示 →
        </span>
      </div>
    </article>
  );
}
