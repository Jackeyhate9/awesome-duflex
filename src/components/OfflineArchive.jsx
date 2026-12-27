import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
  Radio,
} from 'lucide-react';
import OpenBMBMark from './OpenBMBMark.jsx';
import { sanitizeUrl } from '../utils/urlSafety.js';

function EventCard({ event, onOpenSubmit }) {
  const [imgError, setImgError] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const isRecruiting = event.statusType === 'recruiting';
  const rawCover = sanitizeUrl(event.coverImage, '');
  const rawVideo = sanitizeUrl(event.videoUrl, '');
  const safeCtaLink = sanitizeUrl(event.ctaLink, '#recipes');
  const hasValidCover = Boolean(rawCover) && !imgError;
  const hasValidVideo = Boolean(rawVideo) && !videoError;

  useEffect(() => {
    setImgError(false);
    setVideoError(false);
  }, [rawCover, rawVideo]);

  const renderEventMedia = () => {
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
      {/* Timeline Node Dot (OpenBMB Cobalt #315EFE) */}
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

      {/* Event Card */}
      <div
        className={`overflow-hidden rounded-[28px] border p-3.5 shadow-bmb-card transition-all duration-300 hover:shadow-bmb-hover ${
          isRecruiting
            ? 'border-[#C9DBFB] bg-white'
            : 'border-white bg-white/95'
        }`}
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left Visual Poster */}
          <div className="overflow-hidden rounded-[22px] lg:col-span-4">
            {renderEventMedia()}
          </div>

          {/* Right Event Details */}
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

                {isRecruiting ? (
                  <button
                    type="button"
                    onClick={onOpenSubmit}
                    className="bmb-btn-primary inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full px-5 py-2 text-xs font-medium text-white transition-transform hover:scale-[1.02] sm:text-sm"
                  >
                    <span>{event.ctaText || '立即报名'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <a
                    href={safeCtaLink}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#D8E1F0] bg-[#F8FAFD] px-4 py-1.5 text-xs font-medium text-[#464C5E] transition-colors hover:border-[#3A5CE4] hover:text-[#2F57C9]"
                  >
                    <span>{event.ctaText || '查看沉淀配方'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <h3 className="mt-3 text-lg font-semibold text-[#20293D] sm:text-xl">
                {event.title}
              </h3>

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
      </div>
    </div>
  );
}

export default function OfflineArchive({ events, onOpenSubmit }) {
  return (
    <section id="archive" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-[1250px] px-4 sm:px-8">
        {/* Header & Closed-loop Strip */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="bmb-section-title text-3xl font-semibold tracking-tight sm:text-[40px] sm:leading-[54px]">
              线下活动档案馆
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#757F9C] sm:text-[15px]">
              构建面壁社区「线下带机共创 → 现场调通 YAML → 线上开源沉淀」的飞轮闭环。
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-2 self-start rounded-full border border-[#DCE6F7] bg-white px-4 py-2 text-xs font-medium text-[#464C5E] shadow-sm lg:self-auto">
            <span className="text-[#2F57C9]">① 线下实机刷入</span>
            <span className="text-[#B8C4DC]">→</span>
            <span className="text-[#20293D]">② 现场打磨边界</span>
            <span className="text-[#B8C4DC]">→</span>
            <span className="text-[#0E8A5B]">③ PR 永久归档</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative mt-10 space-y-6 before:absolute before:bottom-6 before:left-[13px] before:top-6 before:w-[1.5px] before:bg-gradient-to-b before:from-[#315EFE] before:via-[#C8D6F0] before:to-transparent sm:before:left-[17px]">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onOpenSubmit={onOpenSubmit}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
