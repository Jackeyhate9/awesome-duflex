import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  Database,
  EyeOff,
  GitFork,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb.jsx';
import siteData from '../data/site.json';

/**
 * Level-2 Page: About DuFlex Paradigm, Static JSON Architecture & Security Guardrails (`/about`)
 */
export default function AboutPage({ onOpenSubmit }) {
  return (
    <div className="pt-8 pb-20 sm:pt-12 sm:pb-28">
      <div className="mx-auto max-w-[1250px] px-4 sm:px-8">
        <Breadcrumb items={[{ label: '关于架构与开源复用' }]} />

        <div className="mb-8">
          <h1 className="bmb-section-title text-2xl font-semibold tracking-tight sm:text-4xl">
            {siteData.hubPages?.aboutTitle || 'DuFlex 范式与零后端社区架构'}
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-7 text-[#757F9C] sm:text-[15px]">
            {siteData.hubPages?.aboutSubtitle ||
              '为什么全双工端侧大模型需要一套“何时闭嘴、何时搭手”的场景档案馆？以及各地 OpenBMB 社区大使如何在 30 秒内零成本复用此模板。'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Featured Ice-Blue Card */}
          <div className="bmb-featured-stat rounded-[30px] border border-white/90 p-6 shadow-bmb-card sm:p-10 lg:col-span-7">
            <span className="inline-flex items-center rounded-full bg-white/85 px-3 py-1 font-display text-xs font-semibold text-[#2F57C9] shadow-sm">
              DuFlex = Duplex + Reflex
            </span>
            <h2 className="mt-4 text-xl font-semibold text-[#0C0D15] sm:text-2xl">
              真正的端侧全双工智能，90% 的时间应该懂得“闭嘴”
            </h2>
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

          {/* Right Zero-Backend JSON Architecture Card */}
          <div className="flex flex-col justify-between rounded-[30px] border border-white bg-white p-6 shadow-bmb-card sm:p-10 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F2F5FB] px-3 py-1 font-display text-xs font-semibold text-[#3B4E8F]">
                <Database className="h-3.5 w-3.5 text-[#315EFE]" />
                <span>Zero-Backend Static JSON</span>
              </div>
              <h2 className="mt-4 text-xl font-semibold text-[#0C0D15]">
                三级信息架构，仅需维护 2 个 JSON
              </h2>
              <p className="mt-2.5 text-sm leading-7 text-[#757F9C]">
                一级的精选门户、二级的赛道专题与三级的配方/活动详情页，全部由以下纯静态文件自动生成路由：
              </p>

              <div className="mt-5 space-y-2.5 font-mono text-xs">
                <div className="flex items-center justify-between rounded-xl border border-[#EAEEF7] bg-[#F8FAFD] px-4 py-2.5">
                  <span className="font-semibold text-[#2F57C9]">src/data/recipes.json</span>
                  <span className="font-sans text-[#757F9C]">自动生成二/三级配方页</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-[#EAEEF7] bg-[#F8FAFD] px-4 py-2.5">
                  <span className="font-semibold text-[#20293D]">src/data/events.json</span>
                  <span className="font-sans text-[#757F9C]">自动生成二/三级活动页</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-[#EAEEF7] bg-[#F8FAFD] px-4 py-2.5">
                  <span className="font-semibold text-[#0E7490]">public/images &amp; videos</span>
                  <span className="font-sans text-[#757F9C]">留空自动粉彩插画兜底</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#EFF2F8] pt-4 text-xs text-[#757F9C]">
              <span className="inline-flex items-center gap-1.5">
                <GitFork className="h-3.5 w-3.5 text-[#315EFE]" />
                免费部署 GitHub Pages / Vercel
              </span>
              <span className="font-display font-medium text-[#2F57C9]">
                HOW_TO_EDIT.md
              </span>
            </div>
          </div>
        </div>

        {/* Community Submission Security Guardrails Card */}
        <div className="mt-6 rounded-[30px] border border-white bg-white p-6 shadow-bmb-card sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF8F2] px-3 py-1 text-xs font-semibold text-[#0E8A5B]">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>4 道社区投稿防篡改安全门禁</span>
              </div>
              <h2 className="mt-3 text-xl font-semibold text-[#0C0D15]">
                开放共创且安全可控的 PR 审核流
              </h2>
              <p className="mt-2 text-sm leading-7 text-[#464C5E]">
                仓库内置 GitHub Actions 自动化门禁（<code className="font-mono text-[#20293D]">validate-submission</code>）：外部投稿仅允许修改{' '}
                <code className="font-mono text-[#2F57C9]">src/data/*.json</code> 与{' '}
                <code className="font-mono text-[#2F57C9]">public/images|videos</code>，自动校验 JSON 语法、拦截危险外链协议、限制超大媒体体积并锁定{' '}
                <code className="font-mono text-[#20293D]">main</code> 主分支须经仓库维护者审核通过后方可上线。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenSubmit}
                className="bmb-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.02]"
              >
                <span>提交我的配方</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <Link
                to="/recipes"
                className="inline-flex items-center gap-2 rounded-full border border-[#D8E2F3] bg-[#F8FAFD] px-6 py-3 text-sm font-medium text-[#20293D] hover:border-[#3A5CE4] hover:text-[#2F57C9]"
              >
                <span>浏览场景配方库</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
