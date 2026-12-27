import React from 'react';
import { ExternalLink, Github, Mail, MessageSquare } from 'lucide-react';
import OpenBMBMark from './OpenBMBMark.jsx';
import siteData from '../data/site.json';
import { sanitizeUrl } from '../utils/urlSafety.js';

export default function Footer() {
  const footer = siteData.footer || {};
  const nav = siteData.navbar || {};

  return (
    <footer className="border-t border-[#E6EBF3] bg-white py-12">
      <div className="mx-auto flex max-w-[1250px] flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-8 sm:text-left">
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2.5 sm:justify-start">
            <OpenBMBMark className="h-6 w-6" />
            <span className="font-display text-base font-semibold text-[#0C0D15]">
              {nav.brandName || 'Awesome-DuFlex'}
            </span>
            <span className="text-[#CBD2E1]">·</span>
            <span className="text-xs font-medium text-[#757F9C]">
              {footer.brandSubtitle || 'OpenBMB Community Showcase'}
            </span>
          </div>
          <p className="text-xs text-[#757F9C] sm:text-sm">
            {footer.tagline ||
              'Built for AI for Lives · 欢迎各地 OpenBMB 社区大使 Fork 此模板'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={sanitizeUrl(footer.officialUrl, 'https://openbmb.cn/')}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E9F2] bg-[#F7F8FA] px-4 py-2 text-xs font-medium text-[#464C5E] transition-colors hover:border-[#B2C9F2] hover:bg-[#EEF3FE] hover:text-[#2F57C9]"
          >
            <span>OpenBMB 官网</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <a
            href={sanitizeUrl(
              footer.githubUrl,
              'https://github.com/Jackeyhate9/awesome-duflex'
            )}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub 仓库链接"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E9F2] bg-[#F7F8FA] px-4 py-2 text-xs font-medium text-[#464C5E] transition-colors hover:border-[#B2C9F2] hover:bg-[#EEF3FE] hover:text-[#2F57C9]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub Repo</span>
          </a>

          <a
            href={sanitizeUrl(footer.communityUrl, '#')}
            aria-label="大使社群联系链接"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E9F2] bg-[#F7F8FA] px-4 py-2 text-xs font-medium text-[#464C5E] transition-colors hover:border-[#B2C9F2] hover:bg-[#EEF3FE] hover:text-[#2F57C9]"
          >
            <MessageSquare className="h-3.5 w-3.5 text-[#315EFE]" />
            <span>大使社群</span>
          </a>

          <a
            href={sanitizeUrl(footer.contactEmail, 'mailto:community@example.com')}
            aria-label="联系邮箱"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E9F2] bg-[#F7F8FA] px-4 py-2 text-xs font-medium text-[#464C5E] transition-colors hover:border-[#B2C9F2] hover:bg-[#EEF3FE] hover:text-[#2F57C9]"
          >
            <Mail className="h-3.5 w-3.5 text-[#757F9C]" />
            <span>联系我们</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
