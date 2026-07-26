import React from 'react';

interface PronetLogoProps {
  className?: string;
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'icon-only' | 'light' | 'dark';
}

export const PronetLogo: React.FC<PronetLogoProps> = ({
  className = '',
  showTagline = true,
  size = 'md',
}) => {

  // Size configurations
  const sizeMap = {
    sm: { icon: 'h-7 w-7', text: 'text-xl', tagline: 'text-[8px] tracking-[0.18em]', gap: 'gap-1.5' },
    md: { icon: 'h-9 w-9', text: 'text-2xl', tagline: 'text-[9.5px] tracking-[0.2em]', gap: 'gap-2' },
    lg: { icon: 'h-12 w-12', text: 'text-3xl', tagline: 'text-[11px] tracking-[0.22em]', gap: 'gap-2.5' },
    xl: { icon: 'h-16 w-16', text: 'text-4xl', tagline: 'text-[13px] tracking-[0.24em]', gap: 'gap-3' },
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`inline-flex items-center ${currentSize.gap} ${className}`}>
      {/* Dynamic Ribbon 'P' SVG Icon matching the company logo */}
      <div className={`relative flex-shrink-0 ${currentSize.icon} flex items-center justify-center`}>
        <svg
          viewBox="0 0 200 210"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm"
        >
          <defs>
            {/* Gradient 1: Deep Blue to Cyan ribbon base */}
            <linearGradient id="pGradMain" x1="10%" y1="90%" x2="90%" y2="10%">
              <stop offset="0%" stopColor="#0047FF" />
              <stop offset="45%" stopColor="#0F4CFF" />
              <stop offset="80%" stopColor="#00A3FF" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>

            {/* Gradient 2: Bright aqua top loop highlight */}
            <linearGradient id="pGradTopLoop" x1="10%" y1="10%" x2="90%" y2="90%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#00D2FF" />
              <stop offset="100%" stopColor="#0052FF" />
            </linearGradient>

            {/* Gradient 3: Inner wave fold */}
            <linearGradient id="pGradInner" x1="100%" y1="30%" x2="0%" y2="80%">
              <stop offset="0%" stopColor="#00E5FF" />
              <stop offset="100%" stopColor="#0047FF" />
            </linearGradient>
          </defs>

          {/* Outer ribbon stem sweeping up to the main top loop */}
          <path
            d="M 35 185 C 18 150 12 110 25 72 C 38 32 75 12 120 18 C 160 24 185 58 175 98 C 165 138 128 158 85 155 C 60 153 45 138 48 118 C 52 92 82 78 118 82 C 142 85 155 100 148 115 C 142 128 122 135 102 132 C 85 129 78 118 82 108"
            stroke="url(#pGradMain)"
            strokeWidth="32"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Overlapping top inner glossy highlight loop */}
          <path
            d="M 60 62 C 80 32 125 25 152 48 C 172 65 170 95 148 112 C 122 132 82 122 68 102 C 60 90 68 75 88 72 C 110 68 132 82 128 98"
            stroke="url(#pGradTopLoop)"
            strokeWidth="18"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* Center inner swirl fold */}
          <path
            d="M 82 108 C 88 95 105 88 120 92 C 132 95 138 106 130 116 C 118 128 95 124 88 112"
            fill="url(#pGradInner)"
          />
        </svg>
      </div>

      {/* Wordmark & Tagline Container */}
      <div className="flex flex-col justify-center leading-none">
        {/* 'PRONET' text where 'P' is integrated or text shows 'RONET' / 'PRONET' */}
        <div className="flex items-baseline font-black tracking-tighter">
          <span className={`${currentSize.text} text-[#083FC9] dark:text-[#38BDF8] font-black tracking-tighter font-['Poppins',sans-serif]`}>
            PRONET
          </span>
        </div>

        {/* Tagline "INTERNET UNTUK NUSANTARA" */}
        {showTagline && (
          <span className={`${currentSize.tagline} font-extrabold text-[#00A3FF] dark:text-[#38BDF8] uppercase mt-0.5 whitespace-nowrap`}>
            INTERNET UNTUK NUSANTARA
          </span>
        )}
      </div>
    </div>
  );
};
