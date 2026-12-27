import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

/**
 * OpenBMB-styled breadcrumb navigation for Level-2 and Level-3 pages.
 * items: [{ label: string, to?: string }]
 */
export default function Breadcrumb({ items = [] }) {
  return (
    <nav
      aria-label="面包屑导航"
      className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[#757F9C] sm:text-[13px]"
    >
      <Link
        to="/"
        className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors hover:bg-white hover:text-[#2F57C9]"
      >
        <Home className="h-3.5 w-3.5" />
        <span>首页</span>
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${index}`}>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#B8C3D9]" />
            {item.to && !isLast ? (
              <Link
                to={item.to}
                className="rounded-full px-2.5 py-1 transition-colors hover:bg-white hover:text-[#2F57C9]"
              >
                {item.label}
              </Link>
            ) : (
              <span className="max-w-[240px] truncate rounded-full bg-white/85 px-3 py-1 font-medium text-[#20293D] shadow-sm sm:max-w-md">
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
