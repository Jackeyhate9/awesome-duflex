import React, { useEffect } from 'react';
import { ArrowUpRight, FileSpreadsheet, GitPullRequest, X } from 'lucide-react';
import OpenBMBMark from './OpenBMBMark.jsx';
import siteData from '../data/site.json';
import { sanitizeUrl } from '../utils/urlSafety.js';

export default function SubmitModal({ isOpen, onClose }) {
  const modal = siteData.submitModal || {};

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const prUrl = sanitizeUrl(
    modal.prUrl,
    'https://github.com/Jackeyhate9/awesome-duflex'
  );
  const formUrl = sanitizeUrl(modal.formUrl, '#');
  const isPlaceholderForm = formUrl === '#';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101C3D]/35 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="submit-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg overflow-hidden rounded-[30px] border border-white bg-white p-6 shadow-[0_32px_90px_-20px_rgba(12,26,60,0.3)] sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C6D7F5] bg-[#EEF3FE] px-3 py-1 text-xs font-medium text-[#2F57C9]">
              <OpenBMBMark className="h-3.5 w-3.5" />
              <span>{modal.badge || 'OpenBMB 社区共创通道'}</span>
            </div>
            <h2
              id="submit-modal-title"
              className="mt-3 text-xl font-semibold text-[#0C0D15]"
            >
              {modal.title || '提交我的 DuFlex 配方 / 报名线下局'}
            </h2>
            <p className="mt-1.5 text-xs leading-6 text-[#757F9C]">
              {modal.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭提交弹窗"
            className="rounded-full border border-[#E6EBF5] bg-white p-2 text-[#757F9C] transition-colors hover:bg-[#F3F5FA] hover:text-[#0C0D15]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-3.5">
          {/* Option 1: GitHub PR */}
          <a
            href={prUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => onClose()}
            className="group flex items-start justify-between gap-4 rounded-2xl border border-[#E4EBF7] bg-[#F8FAFE] p-4 transition-all hover:border-[#315EFE] hover:bg-[#F1F5FE]"
          >
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E3ECFF] text-[#315EFE]">
                <GitPullRequest className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-[#0C0D15] group-hover:text-[#2F57C9]">
                    {modal.prTitle || '我是开发者 · 走 GitHub PR 提交'}
                  </span>
                  <span className="rounded-full bg-[#E3ECFF] px-2 py-0.5 text-[10px] font-semibold text-[#2F57C9]">
                    推荐极客
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#69758F]">
                  {modal.prDesc}
                </p>
              </div>
            </div>
            <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#858B9C] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#315EFE]" />
          </a>

          {/* Option 2: Feishu Form */}
          <a
            href={formUrl}
            target={isPlaceholderForm ? undefined : '_blank'}
            rel={isPlaceholderForm ? undefined : 'noreferrer'}
            onClick={(e) => {
              if (isPlaceholderForm) e.preventDefault();
              onClose();
            }}
            className="group flex items-start justify-between gap-4 rounded-2xl border border-[#E4EBF7] bg-[#F8FAFE] p-4 transition-all hover:border-[#00B8D4] hover:bg-[#EFFAFC]"
          >
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E0F7FB] text-[#0891B2]">
                <FileSpreadsheet className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-[#0C0D15] group-hover:text-[#0E7490]">
                    {modal.formTitle || '我是场景玩家 · 填写飞书共创表单'}
                  </span>
                  <span className="rounded-full bg-[#E0F7FB] px-2 py-0.5 text-[10px] font-semibold text-[#0E7490]">
                    零代码 1 分钟
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#69758F]">
                  {modal.formDesc}
                </p>
              </div>
            </div>
            <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#858B9C] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0891B2]" />
          </a>
        </div>
      </div>
    </div>
  );
}
