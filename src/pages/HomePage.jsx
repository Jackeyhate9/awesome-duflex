import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Gamepad2,
  HeartHandshake,
  Laptop,
  MapPin,
  Radio,
  Video,
} from 'lucide-react';
import Hero from '../components/Hero.jsx';
import RecipeCard from '../components/RecipeCard.jsx';
import { SCENARIO_TRACKS } from '../data/tracks.js';
import siteData from '../data/site.json';

const TRACK_ICONS = {
  creative: Video,
  workflow: Laptop,
  gaming: Gamepad2,
  companion: HeartHandshake,
};

/**
 * Level-1 Homepage Portal (精简克制的一级门户，拒绝信息堆砌):
 * 1. Hero + Bento 数据概览
 * 2. 4 大场景赛道入口卡（直达二级赛道目录 `/recipes/track/:slug`）
 * 3. 3 张精选代表配方摘要卡（直达三级配方详情 `/recipes/:id`）
 * 4. 1 条近期线下共创预告横幅（直达三级活动专页 `/events/:id` 与二级档案馆 `/events`）
 */
export default function HomePage({ recipes, events, onOpenSubmit }) {
  const trackCounts = useMemo(() => {
    const map = {};
    for (const track of SCENARIO_TRACKS) {
      map[track.name] = recipes.filter((r) => r.category === track.name).length;
    }
    return map;
  }, [recipes]);

  const featuredRecipes = useMemo(() => {
    const explicit = recipes.filter((r) => r.featured);
    return (explicit.length >= 3 ? explicit : recipes).slice(0, 3);
  }, [recipes]);

  const spotlightEvent = useMemo(() => {
    return (
      events.find((e) => e.statusType === 'recruiting') || events[0] || null
    );
  }, [events]);

  const homeSec = siteData.homeSections || {};

  return (
    <div>
      <Hero firstRecruitingEventId={spotlightEvent?.id || 'beijing-vol-01'} />

      {/* 1. Four Scenario Track Portals -> Level-2 Track Pages */}
      <section className="pt-16 pb-10 sm:pt-24 sm:pb-14">
        <div className="mx-auto max-w-[1250px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="bmb-section-title text-2xl font-semibold tracking-tight sm:text-[36px] sm:leading-[48px]">
                {homeSec.tracksTitle || '按场景赛道探索'}
              </h2>
              <p className="mt-1.5 text-sm text-[#757F9C]">
                {homeSec.tracksSubtitle ||
                  '不同生活与工作流对“AI 何时闭嘴、何时插嘴”有截然不同的容忍边界，点击进入对应二级专题。'}
              </p>
            </div>

            <Link
              to="/recipes"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2F57C9] transition-transform hover:translate-x-0.5"
            >
              <span>查看完整配方总库（{recipes.length}）</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SCENARIO_TRACKS.map((track) => {
              const Icon = TRACK_ICONS[track.slug] || Laptop;
              const count = trackCounts[track.name] || 0;
              return (
                <Link
                  key={track.slug}
                  to={`/recipes/track/${track.slug}`}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-white bg-white p-6 shadow-bmb-card transition-all duration-300 hover:-translate-y-1 hover:shadow-bmb-hover"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl ${track.pillColor}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F5F7] px-2.5 py-1 font-display text-xs font-medium text-[#59657E] transition-colors group-hover:bg-[#EEF3FE] group-hover:text-[#2F57C9]">
                        {count} 个配方
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <div className="mt-5 font-display text-[11px] font-semibold tracking-wider text-[#858B9C]">
                      {track.enLabel}
                    </div>
                    <h3 className="mt-1 text-lg font-semibold text-[#20293D] transition-colors group-hover:text-[#315EFE]">
                      {track.name}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-[#69758F]">
                      {track.shortDesc}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#F0F3F8] pt-3 text-xs font-medium text-[#2F57C9]">
                    进入{track.name}专题 →
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Featured Recipes Preview (Only 3 Compact Summary Cards -> Level-3 Recipe Detail Pages) */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1250px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="bmb-section-title text-2xl font-semibold tracking-tight sm:text-[36px] sm:leading-[48px]">
                {homeSec.featuredTitle || '精选配方速览'}
              </h2>
              <p className="mt-1.5 text-sm text-[#757F9C]">
                {homeSec.featuredSubtitle ||
                  '社区高赞的端侧全双工代表场景，点击进入三级详情页查看 15s 演示与完整 YAML/JSON 配置。'}
              </p>
            </div>

            <Link
              to="/recipes"
              className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#D8E2F3] bg-white px-5 py-2 text-xs font-medium text-[#20293D] shadow-sm transition-all hover:border-[#3A5CE4] hover:text-[#2F57C9] sm:text-sm"
            >
              <span>{homeSec.featuredAllBtn || '浏览全部场景配方'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} variant="compact" />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Single Sleek Offline Event Spotlight Strip -> Level-3 Event Page & Level-2 Archive */}
      {spotlightEvent && (
        <section className="pt-8 pb-20 sm:pt-12 sm:pb-28">
          <div className="mx-auto max-w-[1250px] px-4 sm:px-8">
            <div className="bmb-featured-stat relative overflow-hidden rounded-[30px] border border-white/90 p-6 shadow-bmb-card sm:p-10">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#2F57C9] shadow-sm">
                      <Radio className="h-3 w-3 animate-pulse text-[#315EFE]" />
                      {spotlightEvent.status} · {spotlightEvent.issue}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#464C5E]">
                      <MapPin className="h-3.5 w-3.5 text-[#315EFE]" />
                      {spotlightEvent.city}
                    </span>
                    <span className="inline-flex items-center gap-1 font-display text-xs text-[#464C5E]">
                      <Calendar className="h-3.5 w-3.5 text-[#5E6E8F]" />
                      {spotlightEvent.date}
                    </span>
                  </div>

                  <h2 className="mt-3.5 text-xl font-semibold text-[#0C0D15] sm:text-2xl">
                    {spotlightEvent.title}
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-[#464C5E]">
                    {spotlightEvent.highlight}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={`/events/${spotlightEvent.id}`}
                    className="bmb-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.02]"
                  >
                    <span>活动议程与详情</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={onOpenSubmit}
                    className="inline-flex items-center gap-2 rounded-full border border-[#3A5CE4] bg-white/85 px-6 py-3 text-sm font-medium text-[#2F57C9] transition-colors hover:bg-white"
                  >
                    <span>立即报名 / 投递配方</span>
                  </button>

                  <Link
                    to="/events"
                    className="px-2 text-xs font-medium text-[#464C5E] underline-offset-4 hover:text-[#2F57C9] hover:underline"
                  >
                    往期活动档案 ({events.length}) →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
