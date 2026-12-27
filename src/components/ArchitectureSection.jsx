import React from 'react';
import { Code2, Database, EyeOff, GitFork, Sparkles } from 'lucide-react';

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="scroll-mt-24 py-12 pb-20 sm:py-20 sm:pb-28">
      <div className="mx-auto max-w-[1250px] px-4 sm:px-8">
        <div className="mb-10">
          <h2 className="bmb-section-title text-3xl font-semibold tracking-tight sm:text-[40px] sm:leading-[54px]">
            关于架构与开源复用
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#757F9C] sm:text-[15px]">
            围绕端侧全双工范式与零后端静态架构构建，让全国各地的 OpenBMB 社区大使都能零门槛 Fork 办局。
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Featured Ice-Blue Card (matches openbmb.cn featured dashboard card aesthetic) */}
          <div className="bmb-featured-stat rounded-[30px] border border-white/90 p-6 shadow-bmb-card sm:p-10 lg:col-span-7">
            <span className="inline-flex items-center rounded-full bg-white/85 px-3 py-1 font-display text-xs font-semibold text-[#2F57C9] shadow-sm">
              DuFlex = Duplex + Reflex
            </span>
            <h3 className="mt-4 text-xl font-semibold text-[#0C0D15] sm:text-2xl">
              真正的端侧全双工智能，90% 的时间应该懂得“闭嘴”
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#464C5E]">
              传统云端语音助手依赖“唤醒词 → 等你说完 → 转圈播报”的回合制；而{' '}
              <span className="font-semibold text-[#20293D]">MiniCPM-o 5.5</span>{' '}
              在端侧实现了原生全双工音视频流感知。DuFlex 范式将其收敛为有分寸感的三态反射：
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/80 bg-white/85 p-4 shadow-sm">
                <EyeOff className="h-4 w-4 text-[#56637E]" />
                <div className="mt-2.5 font-display text-xs font-semibold text-[#20293D]">
                  01 / Silent Gate
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#69758F]">
                  心流专注期物理级闭嘴，音视频帧本机即看即焚，零上传隐私无忧。
                </p>
              </div>

              <div className="rounded-2xl border border-[#C9DBFB] bg-white p-4 shadow-sm">
                <Sparkles className="h-4 w-4 text-[#315EFE]" />
                <div className="mt-2.5 font-display text-xs font-semibold text-[#2F57C9]">
                  02 / Micro Trigger
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#464C5E]">
                  捕捉叹息、卡壳或黑屏空窗，以 ≤3 秒短语音或微提示精准点拨。
                </p>
              </div>

              <div className="rounded-2xl border border-white/80 bg-white/85 p-4 shadow-sm">
                <Code2 className="h-4 w-4 text-[#0891B2]" />
                <div className="mt-2.5 font-display text-xs font-semibold text-[#0E7490]">
                  03 / Local Worker
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#69758F]">
                  联动 CPMo-Desktop 在后台默默备好素材切片、报错日志与待办。
                </p>
              </div>
            </div>
          </div>

          {/* Right White Architecture Card */}
          <div className="flex flex-col justify-between rounded-[30px] border border-white bg-white p-6 shadow-bmb-card sm:p-10 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F2F5FB] px-3 py-1 font-display text-xs font-semibold text-[#3B4E8F]">
                <Database className="h-3.5 w-3.5 text-[#315EFE]" />
                <span>Zero-Backend Static JSON</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-[#0C0D15]">
                30 秒改 JSON，非技术大使零成本复用
              </h3>
              <p className="mt-2.5 text-sm leading-7 text-[#757F9C]">
                无需任何服务器或数据库，所有场景卡片、媒体占位与线下归档均由静态文件自动驱动：
              </p>

              <div className="mt-5 space-y-2.5 font-mono text-xs">
                <div className="flex items-center justify-between rounded-xl border border-[#EAEEF7] bg-[#F8FAFD] px-4 py-2.5">
                  <span className="font-semibold text-[#2F57C9]">src/data/recipes.json</span>
                  <span className="font-sans text-[#757F9C]">场景配方源</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-[#EAEEF7] bg-[#F8FAFD] px-4 py-2.5">
                  <span className="font-semibold text-[#20293D]">src/data/events.json</span>
                  <span className="font-sans text-[#757F9C]">线下活动档案</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-[#EAEEF7] bg-[#F8FAFD] px-4 py-2.5">
                  <span className="font-semibold text-[#0E7490]">public/images &amp; videos</span>
                  <span className="font-sans text-[#757F9C]">自动防裂图兜底</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#EFF2F8] pt-4 text-xs text-[#757F9C]">
              <span className="inline-flex items-center gap-1.5">
                <GitFork className="h-3.5 w-3.5 text-[#315EFE]" />
                一键部署 Vercel / GitHub Pages
              </span>
              <span className="font-display font-medium text-[#2F57C9]">
                HOW_TO_EDIT.md
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
