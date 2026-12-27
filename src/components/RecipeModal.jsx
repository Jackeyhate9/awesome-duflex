import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  FileCode2,
  Layers,
  Leaf,
  Pause,
  Play,
  Radio,
  Sparkles,
  VolumeX,
  X,
} from 'lucide-react';
import OpenBMBMark from './OpenBMBMark.jsx';
import { sanitizeUrl } from '../utils/urlSafety.js';

function copyWithFallback(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      ok ? resolve() : reject(new Error('execCommand copy failed'));
    } catch (err) {
      reject(err);
    }
  });
}

function isAnimatedImageUrl(url) {
  return /\.(gif|webp|apng|png|jpe?g|svg)(\?.*)?$/i.test(url);
}

export default function RecipeModal({ recipe, onClose }) {
  const [copied, setCopied] = useState(false);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [coverError, setCoverError] = useState(false);
  const copyTimerRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    if (!recipe) return undefined;

    setCopied(false);
    setIsPlayingDemo(false);
    setVideoError(false);
    setCoverError(false);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, [recipe, onClose]);

  if (!recipe) return null;

  const rawVideoUrl = sanitizeUrl(recipe.videoUrl, '');
  const rawCoverUrl = sanitizeUrl(recipe.coverImage, '');
  const hasValidVideo = Boolean(rawVideoUrl) && !videoError;
  const hasValidCover = Boolean(rawCoverUrl) && !coverError;

  const handleCopy = async () => {
    try {
      await copyWithFallback(recipe.configCode || '');
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleToggleRealVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => setVideoError(true));
      setIsPlayingDemo(true);
    } else {
      vid.pause();
      setIsPlayingDemo(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#101C3D]/35 p-0 backdrop-blur-md sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[28px] border border-white bg-white shadow-[0_32px_90px_-20px_rgba(12,26,60,0.32)] sm:rounded-[30px]"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#EDF1F8] bg-[#FAFBFD] px-5 py-4 sm:px-7 sm:py-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[#F0F2F7] px-2.5 py-0.5 text-xs font-medium text-[#464C5E]">
                {recipe.category}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#C6D7F5] bg-[#EEF3FE] px-2.5 py-0.5 font-display text-xs font-semibold text-[#2F57C9]">
                <OpenBMBMark className="h-3.5 w-3.5" />
                {recipe.model}
              </span>
              {recipe.runtime && (
                <span className="text-xs text-[#757F9C]">
                  · {recipe.runtime}
                </span>
              )}
            </div>
            <h2
              id="recipe-modal-title"
              className="mt-2 text-xl font-semibold text-[#0C0D15] sm:text-2xl"
            >
              {recipe.title}
            </h2>
            <p className="mt-0.5 text-xs text-[#757F9C]">
              场景共创者：{recipe.author}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭弹窗"
            className="rounded-full border border-[#E6EBF5] bg-white p-2 text-[#757F9C] transition-colors hover:bg-[#F3F5FA] hover:text-[#0C0D15]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="space-y-6 overflow-y-auto p-5 sm:p-7">
          {/* 1. Top: 15-Second Demo Video / GIF Stage with OpenBMB Pastel Sky Fallback */}
          {hasValidVideo ? (
            <div className="relative overflow-hidden rounded-[22px] border border-[#DCE6F7] bg-[#F4F7FD]">
              {isAnimatedImageUrl(rawVideoUrl) ? (
                <img
                  src={rawVideoUrl}
                  alt={`${recipe.title} 15s 演示`}
                  onError={() => setVideoError(true)}
                  className="max-h-80 w-full object-contain"
                />
              ) : (
                <div className="relative">
                  <video
                    ref={videoRef}
                    src={rawVideoUrl}
                    poster={hasValidCover ? rawCoverUrl : undefined}
                    controls
                    playsInline
                    onPlay={() => setIsPlayingDemo(true)}
                    onPause={() => setIsPlayingDemo(false)}
                    onError={() => setVideoError(true)}
                    className="max-h-80 w-full bg-[#0C1222] object-contain"
                  />
                  {!isPlayingDemo && (
                    <button
                      type="button"
                      onClick={handleToggleRealVideo}
                      aria-label="播放演示视频"
                      className="bmb-btn-primary absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full text-white transition-transform hover:scale-105"
                    >
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </button>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="relative overflow-hidden rounded-[22px] border border-[#D8E5FA] bg-gradient-to-br from-[#F2F6FF] via-[#E6EFFD] to-[#D9E7FC] p-5 sm:p-6">
              {hasValidCover && (
                <img
                  src={rawCoverUrl}
                  alt=""
                  aria-hidden="true"
                  onError={() => setCoverError(true)}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/70 blur-2xl"
              />

              <div className="relative z-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
                <div className="space-y-2 text-center sm:text-left">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#BDD2F7] bg-white/85 px-3 py-1 text-xs font-medium text-[#2F57C9] shadow-sm">
                    <Radio
                      className={`h-3.5 w-3.5 ${
                        isPlayingDemo
                          ? 'animate-ping text-[#00A6C7]'
                          : 'text-[#315EFE]'
                      }`}
                    />
                    <span>
                      {isPlayingDemo
                        ? '正在模拟 15s 全双工触发流...'
                        : `15s 实机交互演示占位 · ${recipe.demoMeta?.duration || '00:15'}`}
                    </span>
                  </div>

                  <div className="text-sm font-semibold text-[#20293D] sm:text-base">
                    {recipe.demoMeta?.sceneTitle ||
                      `${recipe.title} · 端侧实时状态机采样`}
                  </div>

                  <div className="font-mono text-xs text-[#5B6B8C]">
                    {recipe.demoMeta?.signalTrace ||
                      'DuFlex Stream: Silent Gate -> Signal Trigger -> CPMo-Desktop Worker'}
                  </div>
                </div>

                {/* OpenBMB Gradient Play Button */}
                <button
                  type="button"
                  onClick={() => setIsPlayingDemo((prev) => !prev)}
                  className="bmb-btn-primary relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-white transition-transform hover:scale-105"
                  aria-label={
                    isPlayingDemo ? '暂停演示预览' : '播放 15 秒演示预览'
                  }
                >
                  {isPlayingDemo ? (
                    <Pause className="h-5 w-5 fill-current" />
                  ) : (
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  )}
                </button>
              </div>

              {/* Duplex Timeline Bar */}
              <div className="relative z-10 mt-5 border-t border-[#C9DAFA]/70 pt-3">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-[#64759B]">
                  <span>00:00 [静默监听]</span>
                  <span className="font-semibold text-[#2F57C9]">
                    00:09 [捕获干预信号]
                  </span>
                  <span>00:15 [后台归档]</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/80">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r from-[#92CAFF] via-[#315EFE] to-[#00D3ED] transition-all duration-700 ${
                      isPlayingDemo ? 'w-full' : 'w-3/5'
                    }`}
                  />
                </div>
              </div>
            </div>
          )}

          {/* 2. Middle: DuFlex Boundary Explanation */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#20293D]">
              DuFlex “静默与干预”规则设计
            </h3>
            <p className="text-sm leading-7 text-[#464C5E]">
              {recipe.ruleSummary}
            </p>

            <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#EAEEF6] bg-[#F8FAFC] p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#3B4760]">
                  <VolumeX className="h-3.5 w-3.5 text-[#69758F]" />
                  静默态（何时闭嘴）
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#69758F]">
                  {recipe.states?.silent || '心流专注期保持静默'}
                </p>
              </div>

              <div className="rounded-2xl border border-[#D4E2FC] bg-[#F2F6FF] p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#2F57C9]">
                  <Sparkles className="h-3.5 w-3.5 text-[#315EFE]" />
                  触发态（何时插嘴）
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#20293D]">
                  {recipe.states?.trigger || '捕获关键信号时轻量响应'}
                </p>
              </div>

              <div className="rounded-2xl border border-[#CEEFF7] bg-[#F0FAFC] p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0E7490]">
                  <Layers className="h-3.5 w-3.5 text-[#0891B2]" />
                  后台动作（CPMo-Desktop）
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52627D]">
                  {recipe.states?.background || 'CPMo-Desktop 后台静默处理'}
                </p>
              </div>
            </div>
          </div>

          {/* 3. Copyable YAML/JSON Configuration Block */}
          <div className="overflow-hidden rounded-[22px] border border-[#DCE5F4] bg-[#F6F8FC]">
            <div className="flex items-center justify-between border-b border-[#E3EAF6] bg-white px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-xs font-medium text-[#20293D]">
                <FileCode2 className="h-4 w-4 text-[#315EFE]" />
                <span>
                  duflex-recipe.{recipe.configFormat === 'json' ? 'json' : 'yaml'}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                  copied
                    ? 'bg-[#E6F9F1] text-[#0D7A52] ring-1 ring-[#86DFBA]'
                    : 'bmb-btn-primary text-white hover:scale-[1.02]'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>已复制到剪贴板</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>一键复制配置</span>
                  </>
                )}
              </button>
            </div>

            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#1E2B48]">
              <code>{recipe.configCode}</code>
            </pre>
          </div>

          {/* 4. Bottom: Edge-Cloud Token Saving Estimation Tag */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#CBEAD9] bg-[#F1FBF6] px-4 py-3">
            <div className="flex items-center gap-2.5 text-xs text-[#126B49] sm:text-sm">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#DCF5E8] text-[#0E8A5B]">
                <Leaf className="h-4 w-4" />
              </span>
              <span className="font-medium">{recipe.tokenSaving}</span>
            </div>
            <span className="font-display text-xs font-medium text-[#2E8B67]">
              Edge-First Economics
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
