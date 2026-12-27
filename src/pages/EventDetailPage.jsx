import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Plus,
  Radio,
} from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb.jsx';
import OpenBMBMark from '../components/OpenBMBMark.jsx';
import RecipeCard from '../components/RecipeCard.jsx';

/**
 * Level-3 Page: Single Offline Co-Creation Event Detail & Precipitated Recipes (`/events/:eventId`)
 */
export default function EventDetailPage({ events, recipes, onOpenSubmit }) {
  const { eventId } = useParams();

  const event = useMemo(
    () => events.find((e) => e.id === eventId) || null,
    [events, eventId]
  );

  const eventRecipes = useMemo(() => {
    if (!event) return [];
    return recipes.filter((r) => r.eventId === event.id);
  }, [event, recipes]);

  if (!event) {
    return (
      <div className="mx-auto max-w-[1250px] px-4 py-20 text-center sm:px-8">
        <h1 className="text-2xl font-semibold text-[#20293D]">
          未找到该场共创活动
        </h1>
        <Link
          to="/events"
          className="bmb-btn-primary mt-6 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>返回线下活动档案馆</span>
        </Link>
      </div>
    );
  }

  const isRecruiting = event.statusType === 'recruiting';

  return (
    <div className="pt-8 pb-20 sm:pt-12 sm:pb-28">
      <div className="mx-auto max-w-[1250px] px-4 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Breadcrumb
            items={[
              { label: '线下活动档案馆', to: '/events' },
              { label: event.title },
            ]}
          />

          <Link
            to="/events"
            className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-[#DCE5F4] bg-white px-4 py-1.5 text-xs font-medium text-[#464C5E] shadow-sm transition-colors hover:border-[#3A5CE4] hover:text-[#2F57C9]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>返回活动列表</span>
          </Link>
        </div>

        {/* Event Hero Banner */}
        <div className="bmb-featured-stat overflow-hidden rounded-[30px] border border-white/90 p-6 shadow-bmb-card sm:p-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 font-display text-xs font-semibold text-[#20293D] shadow-sm">
              <OpenBMBMark className="h-3.5 w-3.5" />
              {event.issue}
            </span>

            {isRecruiting ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#315EFE] px-3.5 py-1 text-xs font-semibold text-white">
                <Radio className="h-3 w-3 animate-pulse" />
                {event.status}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCF5E8] px-3.5 py-1 text-xs font-semibold text-[#0E8A5B]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {event.status}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-2xl font-semibold text-[#0C0D15] sm:text-4xl">
            {event.title}
          </h1>

          <p className="mt-3 max-w-3xl text-sm leading-7 text-[#464C5E] sm:text-base">
            {event.description || event.highlight}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-white/70 pt-5 text-xs text-[#33415C] sm:text-sm">
            <div className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#315EFE]" />
              <span>{event.date}</span>
            </div>

            <div className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#315EFE]" />
              <span>{event.venue || event.city}</span>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            {isRecruiting ? (
              <button
                type="button"
                onClick={onOpenSubmit}
                className="bmb-btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.02]"
              >
                <span>{event.ctaText || '立即报名锁定席位'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenSubmit}
                className="inline-flex items-center gap-2 rounded-full border border-[#3A5CE4] bg-white/90 px-6 py-2.5 text-sm font-medium text-[#2F57C9] transition-colors hover:bg-white"
              >
                <Plus className="h-4 w-4" />
                <span>补充提交本场共创配方</span>
              </button>
            )}
          </div>
        </div>

        {/* Agenda & Highlights Grid */}
        {Array.isArray(event.agenda) && event.agenda.length > 0 && (
          <div className="mt-8 rounded-[28px] border border-white bg-white p-6 shadow-bmb-card sm:p-9">
            <h2 className="text-lg font-semibold text-[#0C0D15] sm:text-xl">
              现场共创流程议程（Agenda）
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {event.agenda.map((slot, index) => (
                <div
                  key={`${slot.time}-${index}`}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#EAEEF7] bg-[#F8FAFD] p-4"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E5EDFF] font-display text-xs font-bold text-[#2F57C9]">
                    0{index + 1}
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#2F57C9]">
                      <Clock className="h-3.5 w-3.5" />
                      {slot.time}
                    </div>
                    <div className="mt-1 text-sm font-medium text-[#20293D]">
                      {slot.item}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Linked Recipes Precipitated from this Event -> Level-3 Recipe Detail Pages */}
        <div className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="bmb-section-title text-2xl font-semibold tracking-tight sm:text-3xl">
                {isRecruiting
                  ? '本场共创先导示范配方'
                  : '本场活动沉淀的场景配方'}
              </h2>
              <p className="mt-1.5 text-sm text-[#757F9C]">
                点击任意卡片进入三级配方详情页，查看 15s 实机交互与可复制的端侧 YAML/JSON 配置。
              </p>
            </div>

            <Link
              to="/recipes"
              className="text-xs font-medium text-[#2F57C9] hover:underline sm:text-sm"
            >
              查看全部场景配方库 →
            </Link>
          </div>

          {eventRecipes.length > 0 ? (
            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {eventRecipes.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  variant="standard"
                />
              ))}
            </div>
          ) : (
            <div className="mt-7 rounded-[26px] border border-dashed border-[#C7D6F2] bg-white/80 p-10 text-center">
              <p className="text-sm text-[#757F9C]">
                本场活动配方正在整理收集中，敬请期待！
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
