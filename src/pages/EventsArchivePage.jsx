import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
  Radio,
} from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb.jsx';
import OpenBMBMark from '../components/OpenBMBMark.jsx';
import { sanitizeUrl } from '../utils/urlSafety.js';
import siteData from '../data/site.json';

function EventTimelineItem({ event, recipeCount }) {
  const [imgError, setImgError] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const isRecruiting = event.statusType === 'recruiting';
  const rawCover = sanitizeUrl(event.coverImage, '');
  const rawVideo = sanitizeUrl(event.videoUrl, '');
  const hasValidCover = Boolean(rawCover) && !imgError;
  const hasValidVideo = Boolean(rawVideo) && !videoError;

  useEffect(() => {
    setImgError(false);
    setVideoError(false);
  }, [rawCover, rawVideo]);

  const renderMedia = () => {
    if (hasValidVideo) {
      return (
        <video
          src={rawVideo}
          poster={hasValidCover ? rawCover : undefined}
          muted
          loop
          autoPlay
          playsInline
          onError={() => setVideoError(true)}
          className="h-full w-full object-cover"
        />
      );
    }

    if (hasValidCover) {
      return (
        <img
          src={rawCover}
          alt={event.title}
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      );
    }

    const gradientClass = isRecruiting
      ? 'from-[#DCEBFF] via-[#E9F2FF] to-[#F5F9FF]'
      : 'from-[#EEF3FA] via-[#E5ECF7] to-[#F4F7FB]';

    return (
      <div
        className={`relative flex h-full min-h-[160px] flex-col justify-between overflow-hidden rounded-[22px] bg-gradient-to-br p-5 ${gradientClass}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/80 blur-xl"
        />
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <OpenBMBMark className="h-4 w-4" />
            <span className="font-display text-xs font-semibold text-[#20293D]">
              {event.issue}
            </span>
          </div>
          <span className="rounded-full bg-white/85 px-2.5 py-0.5 font-display text-[10px] font-semibold tracking-wider text-[#2F57C9]">
            CO-CREATION
          </span>
        </div>

        <div className="relative z-10 mt-6">
          <div className="text-sm font-semibold text-[#20293D]">
            {event.city}
          </div>
          <div className="mt-0.5 font-display text-xs text-[#5E6E8F]">
            {event.date}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="relative pl-9 sm:pl-12">
      <span
        className={`absolute left-1 top-8 flex h-5 w-5 items-center justify-center rounded-full border sm:left-2 ${
          isRecruiting
            ? 'border-[#315EFE] bg-[#E8EFFE] shadow-[0_0_0_4px_rgba(49,94,254,0.12)]'
            : 'border-[#C5CEE0] bg-white'
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full ${
            isRecruiting ? 'animate-ping bg-[#315EFE]' : 'bg-[#858B9C]'
          }`}
        />
      </span>

      <Link
        to={`/events/${event.id}`}
        className={`group block overflow-hidden rounded-[28px] border p-3.5 shadow-bmb-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-bmb-hover ${
          isRecruiting
            ? 'border-[#C9DBFB] bg-white'
            : 'border-white bg-white/95'
        }`}
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="overflow-hidden rounded-[22px] lg:col-span-4">
            {renderMedia()}
          </div>

          <div className="flex flex-col justify-between p-2 sm:p-4 lg:col-span-8">
            <div>
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex flex-wrap items-center gap-2.5">
                  {isRecruiting ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EFFE] px-3 py-1 text-xs font-semibold text-[#2F57C9]">
                      <Radio className="h-3 w-3 animate-pulse text-[#315EFE]" />
                      {event.status}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF8F2] px-3 py-1 text-xs font-semibold text-[#117A54]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {event.status}
                    </span>
                  )}

                  <span className="inline-flex items-center gap-1 text-xs text-[#757F9C]">
                    <MapPin className="h-3.5 w-3.5 text-[#315EFE]" />
                    {event.city}
                  </span>

                  <span className="inline-flex items-center gap-1 font-display text-xs text-[#757F9C]">
                    <Calendar className="h-3.5 w-3.5 text-[#858B9C]" />
                    {event.date}
                  </span>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#D8E2F3] bg-[#F8FAFD] px-4 py-1.5 text-xs font-medium text-[#2F57C9] transition-colors group-hover:border-[#315EFE] group-hover:bg-[#315EFE] group-hover:text-white">
                  <span>活动详情与产出（{recipeCount}）</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>

              <h2 className="mt-3 text-lg font-semibold text-[#20293D] transition-colors group-hover:text-[#315EFE] sm:text-xl">
                {event.title}
              </h2>

              <p className="mt-2 text-sm leading-7 text-[#464C5E]">
                {event.highlight}
              </p>
            </div>

            {Array.isArray(event.tags) && event.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {event.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-[#F4F5F7] px-3 py-1 text-xs text-[#757F9C]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}

/**
 * Level-2 Page: Offline Co-Creation Events Archive (`/events`)
 */
export default function EventsArchivePage({ events, recipes }) {
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredEvents = useMemo(() => {
    if (statusFilter === 'all') return events;
    return events.filter((e) => e.statusType === statusFilter);
  }, [events, statusFilter]);

  const recipeCountMap = useMemo(() => {
    const map = {};
    for (const ev of events) {
      map[ev.id] = recipes.filter((r) => r.eventId === ev.id).length;
    }
    return map;
  }, [events, recipes]);

  return (
    <div className="pt-8 pb-20 sm:pt-12 sm:pb-28">
      <div className="mx-auto max-w-[1250px] px-4 sm:px-8">
        <Breadcrumb items={[{ label: '线下活动档案馆' }]} />

        {/* Header Card */}
        <div className="rounded-[30px] border border-white bg-white p-6 shadow-bmb-card sm:p-9">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="bmb-section-title text-2xl font-semibold tracking-tight sm:text-4xl">
                {siteData.hubPages?.eventsTitle || '线下共创活动档案馆'}
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm leading-7 text-[#464C5E]">
                {siteData.hubPages?.eventsSubtitle ||
                  '每一场线下局都是真实的端侧刷机与场景共创实验室。点击任意一场活动进入三级专页查看现场议程、场地详情与当晚沉淀的开源配方。'}
              </p>
            </div>

            <div className="inline-flex flex-wrap items-center gap-2 self-start rounded-full border border-[#DCE6F7] bg-[#F7FAFF] px-4 py-2 text-xs font-medium text-[#464C5E] lg:self-auto">
              <span className="text-[#2F57C9]">① 线下实机刷入</span>
              <span className="text-[#B8C4DC]">→</span>
              <span className="text-[#20293D]">② 现场打磨边界</span>
              <span className="text-[#B8C4DC]">→</span>
              <span className="text-[#0E8A5B]">③ PR 永久归档</span>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#EFF3FA] pt-5">
            {[
              { id: 'all', label: `全部活动 (${events.length})` },
              {
                id: 'recruiting',
                label: `招募中 (${events.filter((e) => e.statusType === 'recruiting').length})`,
              },
              {
                id: 'archived',
                label: `往期沉淀 (${events.filter((e) => e.statusType === 'archived').length})`,
              },
            ].map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                    active
                      ? 'bmb-btn-primary text-white'
                      : 'border border-[#E4EAF5] bg-[#F8FAFD] text-[#464C5E] hover:bg-white hover:text-[#0C0D15]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Timeline List */}
        <div className="relative mt-10 space-y-6 before:absolute before:bottom-6 before:left-[13px] before:top-6 before:w-[1.5px] before:bg-gradient-to-b before:from-[#315EFE] before:via-[#C8D6F0] before:to-transparent sm:before:left-[17px]">
          {filteredEvents.map((event) => (
            <EventTimelineItem
              key={event.id}
              event={event}
              recipeCount={recipeCountMap[event.id] || 0}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
