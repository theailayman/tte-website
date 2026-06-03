/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  lightText?: boolean;
}

export default function Logo({ className = '', showText = true, lightText = false }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* SVG Icon containing the exact geometric reconstruction of the Teachers Together interlocking logo */}
      <svg
        viewBox="0 0 512 288"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-14 h-10 flex-shrink-0"
        aria-hidden="true"
      >
        {/* Left figure: Soft Lavender (#E0E7FF) circle/person */}
        {/* Outer interlocking ring 1 (Left) */}
        <circle
          cx="140"
          cy="150"
          r="78"
          stroke="#C7D2FE"
          strokeWidth="18"
          strokeLinecap="round"
          className="opacity-95"
        />
        {/* Left Head */}
        <circle
          cx="78"
          cy="78"
          r="30"
          fill="#C7D2FE"
        />

        {/* Right figure: Deep Indigo (#4338CA) circle/person */}
        {/* Outer interlocking ring 2 (Right) */}
        <path
          d="M 230 150 A 78 78 0 1 1 164 222"
          stroke="#4338CA"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M 164 78 A 78 78 0 0 1 230 150"
          stroke="#4338CA"
          strokeWidth="18"
          strokeLinecap="round"
        />
        {/* Right Head */}
        <circle
          cx="302"
          cy="78"
          r="30"
          fill="#4338CA"
        />

        {/* Left Inner Asset: Bright Teal (#2DD4BF) speech bubble inside the lavender circle */}
        <g transform="translate(100, 115)">
          <rect
            x="0"
            y="0"
            width="75"
            height="55"
            rx="24"
            fill="#2DD4BF"
          />
          {/* Bubble tail */}
          <path
            d="M 16 50 L 8 68 L 32 53 Z"
            fill="#2DD4BF"
            stroke="#2DD4BF"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </g>

        {/* Right Inner Asset: Soft Lavender (#E0E7FF) book inside the indigo circle */}
        <g transform="translate(210, 115)">
          {/* Back sheet outline */}
          <rect
            x="8"
            y="-4"
            width="44"
            height="62"
            rx="6"
            stroke="#C7D2FE"
            strokeWidth="5"
            fill="none"
          />
          {/* Front sheet filled */}
          <rect
            x="0"
            y="4"
            width="44"
            height="62"
            rx="6"
            fill="#C7D2FE"
          />
          {/* Page fold details lines inside book */}
          <line x1="10" y1="20" x2="34" y2="20" stroke="#4338CA" strokeWidth="4" strokeLinecap="round" />
          <line x1="10" y1="36" x2="34" y2="36" stroke="#4338CA" strokeWidth="4" strokeLinecap="round" />
          <line x1="10" y1="52" x2="26" y2="52" stroke="#4338CA" strokeWidth="4" strokeLinecap="round" />
        </g>
      </svg>

      {/* Brand Name Text: Styled to prevent clashing and support dark mode/footers */}
      {showText && (
        <div className="flex flex-col tracking-tight leading-none text-left">
          <span
            className={`font-extrabold text-[15px] tracking-wide font-display ${
              lightText ? 'text-white' : 'text-indigo-dark'
            }`}
          >
            Teachers
          </span>
          <span
            className={`font-semibold text-[13px] tracking-wider uppercase font-sans ${
              lightText ? 'text-teal' : 'text-indigo'
            }`}
          >
            Together
          </span>
        </div>
      )}
    </div>
  );
}
