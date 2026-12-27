import React from 'react';

/**
 * Official OpenBMB woven-brick emblem (#315EFE electric blue + #00D3ED cyan)
 */
export default function OpenBMBMark({ className = 'h-7 w-7' }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Electric Blue bricks (#315EFE) */}
      <rect x="0" y="1" width="10.2" height="3.8" rx="1.9" fill="#315EFE" />
      <rect x="4.8" y="6.5" width="10.2" height="3.8" rx="1.9" fill="#315EFE" />
      <rect x="0" y="12" width="10.2" height="3.8" rx="1.9" fill="#315EFE" />
      <rect x="4.8" y="17.5" width="10.2" height="3.8" rx="1.9" fill="#315EFE" />
      <rect x="0" y="23" width="10.2" height="3.8" rx="1.9" fill="#315EFE" />

      {/* Crystalline Cyan bricks (#00D3ED) */}
      <rect x="12.2" y="1" width="10.2" height="3.8" rx="1.9" fill="#00D3ED" />
      <rect x="17" y="6.5" width="10.2" height="3.8" rx="1.9" fill="#00D3ED" />
      <rect x="12.2" y="12" width="10.2" height="3.8" rx="1.9" fill="#00D3ED" />
      <rect x="17" y="17.5" width="10.2" height="3.8" rx="1.9" fill="#00D3ED" />
      <rect x="12.2" y="23" width="10.2" height="3.8" rx="1.9" fill="#00D3ED" />
    </svg>
  );
}
