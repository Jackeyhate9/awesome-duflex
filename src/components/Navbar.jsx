import React from 'react';
import { Plus } from 'lucide-react';
import OpenBMBMark from './OpenBMBMark.jsx';

export default function Navbar({ onOpenSubmit }) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E7ECF5]/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[66px] max-w-[1250px] items-center justify-between px-4 sm:px-8">
        {/* Left: Official OpenBMB Woven Mark + Awesome-DuFlex + Community Badge */}
        <a
          href="#"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <OpenBMBMark className="h-7 w-7 shrink-0 transition-transform duration-200 group-hover:scale-105" />

          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2.5">
            <span className="font-display text-[17px] font-semibold tracking-tight text-[#0C0D15] sm:text-[19px]">
              Awesome-DuFlex
            </span>
            <span className="inline-flex w-fit items-center rounded-full border border-[#B2C9F2]/70 bg-[#EEF2FB] px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-[#2F57C9] sm:text-[11px]">
              OpenBMB Community
            </span>
          </div>
        </a>

        {/* Center: Official openbmb.cn 90px Pill Navigation */}
        <nav className="hidden items-center gap-2 md:flex">
          <a
            href="#recipes"
            className="inline-flex h-[38px] items-center justify-center rounded-[90px] px-5 text-sm font-normal text-[#464C5E] transition-all hover:bg-[#F3F3F3] hover:font-medium hover:text-[#0C0D15]"
          >
            场景配方
          </a>
          <a
            href="#archive"
            className="inline-flex h-[38px] items-center justify-center rounded-[90px] px-5 text-sm font-normal text-[#464C5E] transition-all hover:bg-[#F3F3F3] hover:font-medium hover:text-[#0C0D15]"
          >
            线下档案
          </a>
          <a
            href="#architecture"
            className="inline-flex h-[38px] items-center justify-center rounded-[90px] px-5 text-sm font-normal text-[#464C5E] transition-all hover:bg-[#F3F3F3] hover:font-medium hover:text-[#0C0D15]"
          >
            关于架构
          </a>
        </nav>

        {/* Right: Signature 999px Capsule Primary CTA */}
        <button
          type="button"
          onClick={onOpenSubmit}
          className="bmb-btn-primary inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium text-white transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-sm"
        >
          <Plus className="h-3.5 w-3.5 stroke-[2.4]" />
          <span>提交我的配方</span>
        </button>
      </div>

      {/* Mobile Pill Bar */}
      <div className="flex items-center justify-center gap-2 border-t border-[#EEF2F8] bg-white/95 px-4 py-1.5 text-xs md:hidden">
        <a
          href="#recipes"
          className="rounded-full px-3.5 py-1 text-[#464C5E] transition-colors hover:bg-[#F3F3F3] hover:text-[#0C0D15]"
        >
          场景配方
        </a>
        <a
          href="#archive"
          className="rounded-full px-3.5 py-1 text-[#464C5E] transition-colors hover:bg-[#F3F3F3] hover:text-[#0C0D15]"
        >
          线下档案
        </a>
        <a
          href="#architecture"
          className="rounded-full px-3.5 py-1 text-[#464C5E] transition-colors hover:bg-[#F3F3F3] hover:text-[#0C0D15]"
        >
          关于架构
        </a>
      </div>
    </header>
  );
}
