import React, { useEffect } from 'react';
import { ArrowUpRight, FileSpreadsheet, GitPullRequest, X } from 'lucide-react';
import OpenBMBMark from './OpenBMBMark.jsx';

export default function SubmitModal({ isOpen, onClose }) {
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
              <span>OpenBMB 社区共创通道</span>
            </div>
            <h2
              id="submit-modal-title"
              className="mt-3 text-xl font-semibold text-[#0C0D15]"
            >
              提交我的 DuFlex 配方 / 报名线下局
            </h2>
            <p className="mt-1.5 text-xs leading-6 text-[#757F9C]">
              无论你是硬核开发者还是直觉敏锐的场景玩家，都可以把“AI 何时闭嘴、何时搭把手”的好点子沉淀至展厅。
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
            href="https://github.com/Jackeyhate9/awesome-duflex"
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
                    我是开发者 · 走 GitHub PR 提交
                  </span>
                  <span className="rounded-full bg-[#E3ECFF] px-2 py-0.5 text-[10px] font-semibold text-[#2F57C9]">
                    推荐极客
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#69758F]">
                  Fork 仓库并在 <code className="font-mono text-[#20293D]">src/data/recipes.json</code> 新增配置，合入后自动点亮你的贡献者署名。
                </p>
              </div>
            </div>
            <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#858B9C] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#315EFE]" />
          </a>

          {/* Option 2: Feishu Form */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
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
                    我是场景玩家 · 填写飞书共创表单
                  </span>
                  <span className="rounded-full bg-[#E0F7FB] px-2 py-0.5 text-[10px] font-semibold text-[#0E7490]">
                    零代码 1 分钟
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#69758F]">
                  用自然语言写下场景想法或报名「北京 Vol.01 线下共创夜」，社区大使协助转化为端侧 YAML 并为你署名。
                </p>
              </div>
            </div>
            <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#858B9C] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0891B2]" />
          </a>
        </div>

        <div className="mt-5 rounded-xl bg-[#F4F6FA] px-3.5 py-2.5 text-center text-[11px] text-[#858B9C]">
          当前外部跳转链接为 MVP 占位（#）· 上线前可在 SubmitModal.jsx 替换为正式 GitHub 仓库与飞书表单链接
        </div>
      </div>
    </div>
  );
}
