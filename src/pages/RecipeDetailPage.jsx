import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Cpu,
  Download,
  FileCode2,
  Layers,
  Leaf,
  Pause,
  Play,
  Radio,
  Sparkles,
  VolumeX,
} from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb.jsx';
import OpenBMBMark from '../components/OpenBMBMark.jsx';
import RecipeCard from '../components/RecipeCard.jsx';
import { getTrackByCategoryName } from '../data/tracks.js';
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

/**
 * Level-3 Page: Dedicated Scenario Recipe Detail Page (`/recipes/:recipeId`)
 */
export default function RecipeDetailPage({ recipes, events }) {
  const { recipeId } = useParams();
  const [copied, setCopied] = useState(false);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [coverError, setCoverError] = useState(false);
  const copyTimerRef = useRef(null);
  const videoRef = useRef(null);

  const recipe = useMemo(
    () => recipes.find((r) => r.id === recipeId) || null,
    [recipes, recipeId]
  );

  useEffect(() => {
    setCopied(false);
    setIsPlayingDemo(false);
    setVideoError(false);
    setCoverError(false);
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, [recipeId]);

  const track = useMemo(
    () => (recipe ? getTrackByCategoryName(recipe.category) : null),
    [recipe]
  );

  const linkedEvent = useMemo(() => {
    if (!recipe?.eventId) return null;
    return events.find((e) => e.id === recipe.eventId) || null;
  }, [recipe, events]);

  const relatedRecipes = useMemo(() => {
    if (!recipe) return [];
    const sameCategory = recipes.filter(
      (r) => r.id !== recipe.id && r.category === recipe.category
    );
    const others = recipes.filter(
      (r) => r.id !== recipe.id && r.category !== recipe.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [recipes, recipe]);

  if (!recipe) {
    return (
      <div className="mx-auto max-w-[1250px] px-4 py-20 text-center sm:px-8">
        <h1 className="text-2xl font-semibold text-[#20293D]">
          未找到该场景配方
        </h1>
        <p className="mt-2 text-sm text-[#757F9C]">
          该配方链接可能已变更或尚未收录。
        </p>
        <Link
          to="/recipes"
          className="bmb-btn-primary mt-6 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>返回场景配方库</span>
        </Link>
      </div>
    );
  }

  const rawVideoUrl = sanitizeUrl(recipe.videoUrl, '');
  const rawCoverUrl = sanitizeUrl(recipe.coverImage, '');
  const hasValidVideo = Boolean(rawVideoUrl) && !videoError;
  const hasValidCover = Boolean(rawCoverUrl) && !coverError;
  const fileExt = recipe.configFormat === 'json' ? 'json' : 'yaml';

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

  const handleDownloadConfig = () => {
    const blob = new Blob([recipe.configCode || ''], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${recipe.id}.${fileExt}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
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
    <div className="pt-8 pb-20 sm:pt-12 sm:pb-28">
      <div className="mx-auto max-w-[1250px] px-4 sm:px-8">
        {/* Level-3 Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Breadcrumb
            items={[
              { label: '场景配方库', to: '/recipes' },
              {
                label: recipe.category,
                to: track ? `/recipes/track/${track.slug}` : '/recipes',
              },
              { label: recipe.title },
            ]}
          />

          <Link
            to={track ? `/recipes/track/${track.slug}` : '/recipes'}
            className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-[#DCE5F4] bg-white px-4 py-1.5 text-xs font-medium text-[#464C5E] shadow-sm transition-colors hover:border-[#3A5CE4] hover:text-[#2F57C9]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>返回{recipe.category}列表</span>
          </Link>
        </div>

        {/* Title Header Block */}
        <div className="rounded-[30px] border border-white bg-white p-6 shadow-bmb-card sm:p-9">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to={track ? `/recipes/track/${track.slug}` : '/recipes'}
              className="rounded-full bg-[#EEF3FE] px-3 py-1 text-xs font-medium text-[#2F57C9] hover:bg-[#E0EAFC]"
            >
              {recipe.category}
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C6D7F5] bg-white px-3 py-1 font-display text-xs font-semibold text-[#20293D]">
              <OpenBMBMark className="h-3.5 w-3.5" />
              {recipe.model}
            </span>
            {recipe.latency && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F5F7] px-3 py-1 text-xs text-[#5E6D8C]">
                <Activity className="h-3.5 w-3.5 text-[#315EFE]" />
                {recipe.latency}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[#0C0D15] sm:text-4xl">
            {recipe.title}
          </h1>
          <p className="mt-2 text-sm text-[#757F9C]">
            场景共创者：<span className="font-medium text-[#464C5E]">{recipe.author}</span>
          </p>
        </div>

        {/* Main 2-Column Deep Specification Layout */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Primary Content (8 cols) */}
          <div className="space-y-6 lg:col-span-8">
            {/* 1. 15s Demo Video / GIF Player with Automatic Gradient Fallback */}
            <div className="overflow-hidden rounded-[28px] border border-white bg-white p-4 shadow-bmb-card sm:p-6">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-semibold text-[#20293D]">
                  15 秒实机交互演示
                </span>
                <span className="font-mono text-xs text-[#757F9C]">
                  Full-Duplex Signal Stream
                </span>
              </div>

              {hasValidVideo ? (
                <div className="relative overflow-hidden rounded-[20px] border border-[#DCE6F7] bg-[#F4F7FD]">
                  {isAnimatedImageUrl(rawVideoUrl) ? (
                    <img
                      src={rawVideoUrl}
                      alt={`${recipe.title} 15s 演示`}
                      onError={() => setVideoError(true)}
                      className="max-h-96 w-full object-contain"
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
                        className="max-h-96 w-full bg-[#0C1222] object-contain"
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
                <div className="relative overflow-hidden rounded-[22px] border border-[#D8E5FA] bg-gradient-to-br from-[#F2F6FF] via-[#E6EFFD] to-[#D9E7FC] p-5 sm:p-7">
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
                    className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/75 blur-2xl"
                  />

                  <div className="relative z-10 flex flex-col items-center justify-between gap-5 sm:flex-row">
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
                            : `15s 演示预览占位 · ${recipe.demoMeta?.duration || '00:15'}`}
                        </span>
                      </div>

                      <div className="text-base font-semibold text-[#20293D] sm:text-lg">
                        {recipe.demoMeta?.sceneTitle ||
                          `${recipe.title} · 端侧实时状态机采样`}
                      </div>

                      <div className="font-mono text-xs text-[#5B6B8C]">
                        {recipe.demoMeta?.signalTrace ||
                          'DuFlex Stream: Silent Gate -> Signal Trigger -> CPMo-Desktop Worker'}
                      </div>
                    </div>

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

                  <div className="relative z-10 mt-6 border-t border-[#C9DAFA]/70 pt-3.5">
                    <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-[#64759B]">
                      <span>00:00 [静默监听]</span>
                      <span className="font-semibold text-[#2F57C9]">
                        00:09 [捕获干预信号]
                      </span>
                      <span>00:15 [后台归档]</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/80">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r from-[#92CAFF] via-[#315EFE] to-[#00D3ED] transition-all duration-700 ${
                          isPlayingDemo ? 'w-full' : 'w-3/5'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 2. Detailed DuFlex Tri-State Design Breakdown */}
            <div className="rounded-[28px] border border-white bg-white p-6 shadow-bmb-card sm:p-8">
              <h2 className="text-lg font-semibold text-[#0C0D15]">
                DuFlex “静默与干预”三态设计拆解
              </h2>
              <p className="mt-2.5 text-sm leading-7 text-[#464C5E]">
                {recipe.ruleSummary}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#EAEEF6] bg-[#F8FAFC] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#3B4760]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#E6ECF5]">
                      <VolumeX className="h-3.5 w-3.5 text-[#56637E]" />
                    </span>
                    <span>静默态（何时闭嘴）</span>
                  </div>
                  <p className="mt-2.5 text-xs leading-6 text-[#5B6780]">
                    {recipe.states?.silent || '心流专注期保持静默'}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#D4E2FC] bg-[#F2F6FF] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#2F57C9]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#DCE8FF]">
                      <Sparkles className="h-3.5 w-3.5 text-[#315EFE]" />
                    </span>
                    <span>触发态（何时插嘴）</span>
                  </div>
                  <p className="mt-2.5 text-xs leading-6 text-[#20293D]">
                    {recipe.states?.trigger || '捕获关键信号时轻量响应'}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#CEEFF7] bg-[#F0FAFC] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0E7490]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#DCF4FA]">
                      <Layers className="h-3.5 w-3.5 text-[#0891B2]" />
                    </span>
                    <span>后台动作（CPMo-Desktop）</span>
                  </div>
                  <p className="mt-2.5 text-xs leading-6 text-[#4D5E7A]">
                    {recipe.states?.background || 'CPMo-Desktop 后台静默处理'}
                  </p>
                </div>
              </div>
            </div>

            {/* 3. Full Copyable & Downloadable YAML/JSON Configuration Code */}
            <div className="overflow-hidden rounded-[28px] border border-white bg-white p-6 shadow-bmb-card sm:p-8">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-[#0C0D15]">
                    可复现端侧配方配置（{fileExt.toUpperCase()}）
                  </h2>
                  <p className="mt-0.5 text-xs text-[#757F9C]">
                    一键复制或下载配置后即可导入 CPMo-Desktop 本地状态机运行
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadConfig}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E2F3] bg-white px-3.5 py-1.5 text-xs font-medium text-[#464C5E] transition-colors hover:border-[#3A5CE4] hover:text-[#2F57C9]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>下载 .{fileExt}</span>
                  </button>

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
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#DCE5F4] bg-[#F6F8FC]">
                <div className="flex items-center gap-2 border-b border-[#E3EAF6] bg-white/80 px-4 py-2.5 font-mono text-xs text-[#464C5E]">
                  <FileCode2 className="h-4 w-4 text-[#315EFE]" />
                  <span>
                    {recipe.id}.{fileExt}
                  </span>
                </div>
                <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-[#1E2B48]">
                  <code>{recipe.configCode}</code>
                </pre>
              </div>
            </div>
          </div>

          {/* Right Sticky Spec & Economics Sidebar (4 cols) */}
          <aside className="space-y-5 lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-24">
              {/* Edge vs Cloud Token Saving Card */}
              <div className="rounded-[26px] border border-[#CBEAD9] bg-gradient-to-br from-[#F1FBF6] to-white p-6 shadow-bmb-card">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#DCF5E8] px-3 py-1 font-display text-[11px] font-semibold text-[#0E8A5B]">
                  <Leaf className="h-3.5 w-3.5" />
                  <span>EDGE-FIRST ECONOMICS</span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-[#0F5C3F]">
                  端云省钱与隐私估算
                </h3>
                <p className="mt-2 text-xs leading-6 text-[#1A6B4C]">
                  {recipe.tokenSaving}
                </p>
              </div>

              {/* Technical Runtime Spec Card */}
              <div className="rounded-[26px] border border-white bg-white p-6 shadow-bmb-card">
                <h3 className="text-sm font-semibold text-[#20293D]">
                  端侧运行环境与传感器规格
                </h3>

                <dl className="mt-4 space-y-3 text-xs">
                  <div className="flex items-center justify-between border-b border-[#F1F4FA] pb-2.5">
                    <dt className="text-[#757F9C]">基座模型</dt>
                    <dd className="inline-flex items-center gap-1 font-display font-semibold text-[#2F57C9]">
                      <Cpu className="h-3.5 w-3.5" />
                      {recipe.model}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between border-b border-[#F1F4FA] pb-2.5">
                    <dt className="text-[#757F9C]">推荐算力载体</dt>
                    <dd className="font-medium text-[#20293D]">
                      {recipe.runtime || 'CPMo-Desktop 本地环境'}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between border-b border-[#F1F4FA] pb-2.5">
                    <dt className="text-[#757F9C]">端侧感知延迟</dt>
                    <dd className="font-mono font-medium text-[#20293D]">
                      {recipe.latency || '< 100ms'}
                    </dd>
                  </div>
                </dl>

                {Array.isArray(recipe.sensors) && recipe.sensors.length > 0 && (
                  <div className="mt-4">
                    <div className="text-xs text-[#757F9C]">输入信号源</div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {recipe.sensors.map((sensor) => (
                        <span
                          key={sensor}
                          className="rounded-lg bg-[#F4F6FA] px-2.5 py-1 text-[11px] font-medium text-[#464C5E]"
                        >
                          {sensor}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Cross-link to Level-3 Offline Event Page */}
              {linkedEvent && (
                <Link
                  to={`/events/${linkedEvent.id}`}
                  className="group block rounded-[26px] border border-[#D8E5FA] bg-gradient-to-br from-[#F4F8FF] to-white p-6 shadow-bmb-card transition-all hover:-translate-y-0.5 hover:border-[#315EFE]"
                >
                  <div className="flex items-center justify-between text-xs font-medium text-[#2F57C9]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      诞生自共创活动
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <div className="mt-2 text-sm font-semibold text-[#20293D] group-hover:text-[#315EFE]">
                    {linkedEvent.title}
                  </div>
                  <div className="mt-1 text-xs text-[#757F9C]">
                    {linkedEvent.city} · {linkedEvent.status}
                  </div>
                </Link>
              )}
            </div>
          </aside>
        </div>

        {/* Bottom Related Recipes Navigation */}
        {relatedRecipes.length > 0 && (
          <div className="mt-16 border-t border-[#E6ECF5] pt-12">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-[#20293D]">
                继续探索其他 DuFlex 场景配方
              </h2>
              <Link
                to="/recipes"
                className="text-xs font-medium text-[#2F57C9] hover:underline sm:text-sm"
              >
                返回配方总库 →
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedRecipes.map((item) => (
                <RecipeCard key={item.id} recipe={item} variant="compact" />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
