import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Filter, Plus, Search, Sparkles, X } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb.jsx';
import RecipeCard from '../components/RecipeCard.jsx';
import { SCENARIO_TRACKS, getTrackBySlug } from '../data/tracks.js';
import siteData from '../data/site.json';

/**
 * Level-2 Page: Scenario Recipes Hub & Track Directory (`/recipes` and `/recipes/track/:trackSlug`)
 */
export default function RecipesHubPage({ recipes, onOpenSubmit }) {
  const { trackSlug } = useParams();
  const [searchQuery, setSearchQuery] = useState('');

  const currentTrack = useMemo(
    () => (trackSlug ? getTrackBySlug(trackSlug) : null),
    [trackSlug]
  );

  const trackCounts = useMemo(() => {
    const counts = { all: recipes.length };
    for (const track of SCENARIO_TRACKS) {
      counts[track.slug] = recipes.filter((r) => r.category === track.name).length;
    }
    return counts;
  }, [recipes]);

  const filteredRecipes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return recipes.filter((item) => {
      const matchTrack = currentTrack
        ? item.category === currentTrack.name
        : true;
      if (!matchTrack) return false;
      if (!q) return true;

      const haystack = [
        item.title,
        item.category,
        item.author,
        item.model,
        item.tagline,
        item.ruleSummary,
        item.states?.silent,
        item.states?.trigger,
        item.states?.background,
        ...(item.sensors || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [recipes, currentTrack, searchQuery]);

  const breadcrumbItems = currentTrack
    ? [
        { label: '场景配方库', to: '/recipes' },
        { label: `${currentTrack.name}赛道` },
      ]
    : [{ label: '场景配方库' }];

  return (
    <div className="pt-8 pb-20 sm:pt-12 sm:pb-28">
      <div className="mx-auto max-w-[1250px] px-4 sm:px-8">
        <Breadcrumb items={breadcrumbItems} />

        {/* Level-2 Track Header Banner */}
        <div
          className={`rounded-[30px] border border-white bg-gradient-to-br p-6 shadow-bmb-card sm:p-9 ${
            currentTrack
              ? currentTrack.accentBg
              : 'from-white via-[#F4F8FF] to-[#E9F1FD]'
          }`}
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 font-display text-[11px] font-semibold tracking-wider text-[#2F57C9] shadow-sm">
                <Sparkles className="h-3 w-3 text-[#315EFE]" />
                <span>
                  {currentTrack ? currentTrack.enLabel : 'ALL DUFLEX SCENARIOS'}
                </span>
              </div>

              <h1 className="bmb-section-title mt-3 text-2xl font-semibold tracking-tight sm:text-4xl">
                {currentTrack
                  ? `${currentTrack.name} · 场景配方专题`
                  : siteData.hubPages?.recipesTitle || 'DuFlex 场景配方总库'}
              </h1>

              <p className="mt-2.5 text-sm leading-7 text-[#464C5E]">
                {currentTrack
                  ? currentTrack.principle
                  : siteData.hubPages?.recipesSubtitle ||
                    '汇集 OpenBMB 社区共创的 MiniCPM-o 5.5 全双工场景配方。切换下方赛道或检索传感器关键词，点击任意配方进入三级详情页获取完整 YAML/JSON 配置。'}
              </p>
            </div>

            {/* Instant Search Box */}
            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#757F9C]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索场景、传感器、作者..."
                aria-label="搜索场景配方"
                className="h-11 w-full rounded-full border border-white/90 bg-white/90 pl-10 pr-9 text-sm text-[#0C0D15] placeholder-[#858B9C] shadow-sm backdrop-blur-md focus:border-[#315EFE] focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="清空搜索词"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#858B9C] hover:bg-[#F3F4F6] hover:text-[#0C0D15]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Sub-route Scenario Track Tabs */}
          <div
            role="navigation"
            aria-label="赛道分类导航"
            className="mt-7 flex flex-wrap items-center gap-2 border-t border-white/70 pt-5"
          >
            <Link
              to="/recipes"
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                !currentTrack
                  ? 'bmb-btn-primary text-white'
                  : 'border border-white/80 bg-white/85 text-[#464C5E] hover:bg-white hover:text-[#0C0D15]'
              }`}
            >
              <span>全部赛道</span>
              <span
                className={`rounded-full px-1.5 py-0.2 font-display text-[11px] ${
                  !currentTrack
                    ? 'bg-white/20 text-white'
                    : 'bg-[#F0F2F7] text-[#757F9C]'
                }`}
              >
                {trackCounts.all}
              </span>
            </Link>

            {SCENARIO_TRACKS.map((track) => {
              const isActive = currentTrack?.slug === track.slug;
              return (
                <Link
                  key={track.slug}
                  to={`/recipes/track/${track.slug}`}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                    isActive
                      ? 'bmb-btn-primary text-white'
                      : 'border border-white/80 bg-white/85 text-[#464C5E] hover:bg-white hover:text-[#0C0D15]'
                  }`}
                >
                  <span>{track.name}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 font-display text-[11px] ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[#F0F2F7] text-[#757F9C]'
                    }`}
                  >
                    {trackCounts[track.slug] ?? 0}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recipes Cards Grid -> Level-3 Detail Pages */}
        {filteredRecipes.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                variant="standard"
              />
            ))}

            {/* Co-creation Invitation Slot Card */}
            <button
              type="button"
              onClick={onOpenSubmit}
              className="group flex min-h-[340px] flex-col items-center justify-center rounded-[28px] border-[1.5px] border-dashed border-[#C5D5F2] bg-gradient-to-b from-white/80 to-[#EFF4FC]/70 p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#3A5CE4] hover:bg-white hover:shadow-bmb-card"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EEF3FE] text-[#315EFE] transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#315EFE] group-hover:text-white">
                <Plus className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-[#20293D]">
                在{currentTrack ? `「${currentTrack.name}」` : '配方库'}贡献新场景
              </h3>
              <p className="mt-2 max-w-xs text-xs leading-6 text-[#757F9C]">
                无论是厨房备菜免动手大厨、自习室专注陪伴还是硬件改装，提交 PR 或飞书表单即可点亮专属三级详情页。
              </p>
              <span className="mt-5 inline-flex items-center rounded-full border border-[#3A5CE4] bg-white px-5 py-2 text-xs font-medium text-[#2F57C9] transition-colors group-hover:bg-[#315EFE] group-hover:text-white">
                提交我的配方 →
              </span>
            </button>
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center justify-center rounded-[28px] bg-white py-16 text-center shadow-bmb-card">
            <Filter className="h-8 w-8 text-[#858B9C]" />
            <p className="mt-3 text-sm text-[#757F9C]">
              没有找到匹配的场景配方，换个关键词或快来提交首个配方！
            </p>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-4 rounded-full border border-[#D8E2F3] px-4 py-1.5 text-xs font-medium text-[#2F57C9] hover:bg-[#F3F6FC]"
              >
                清除搜索条件
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
