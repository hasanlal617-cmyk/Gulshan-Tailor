
import React from 'react';

const IMAGE_BASE = `${import.meta.env.BASE_URL}images/`;

export const BrandLogo = ({
  variant = 'light',
  showMultilingual = false,
  compact = false,
}) => {
  const isDark = variant === 'dark';

  return (
    <div className="inline-flex items-center gap-2 sm:gap-3 select-none">
      {/* Original GT Monogram from Visiting Card */}
      <div
        className={`relative flex items-center justify-center rounded-xl transition-transform duration-300 ${
          isDark
            ? 'bg-white/95 p-1.5 shadow-sm ring-1 ring-white/20'
            : 'bg-[#F8F7F2] p-1 sm:p-1.5 ring-1 ring-[#087A45]/15'
        }`}
      >
        <img
          src={`${IMAGE_BASE}gt-monogram.png`}
          alt="GT Monogram"
          className={`${compact ? 'h-8 w-auto' : 'h-8 sm:h-10 w-auto'} object-contain`}
        />
      </div>

      {/* Brand Wordmark */}
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1 sm:gap-1.5">
          <span
            className={`font-extrabold tracking-tight ${
              compact ? 'text-lg' : 'text-base sm:text-xl md:text-2xl'
            } ${isDark ? 'text-white' : 'text-[#087A45]'}`}
          >
            GULSHAN
          </span>

          <span
            className={`font-bold tracking-wide ${
              compact ? 'text-sm' : 'text-xs sm:text-base md:text-lg'
            } ${isDark ? 'text-[#F4A16B]' : 'text-[#174B35]'}`}
          >
            TAILOR
          </span>
        </div>

        {showMultilingual ? (
          <div className="mt-1 flex items-center gap-2.5 text-[11px] font-medium">
            <span className={`font-hindi ${isDark ? 'text-[#F4A16B]' : 'text-[#E87932]'}`}>
              गुलशन टेलर
            </span>

            <span className={isDark ? 'text-white/30' : 'text-[#252525]/25'}>
              •
            </span>

            <span className={`font-urdu ${isDark ? 'text-[#F4A16B]' : 'text-[#E87932]'}`}>
              گلشن ٹیلر
            </span>
          </div>
        ) : (
          <span
            className={`mt-0.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.18em] ${
              isDark ? 'text-[#F4A16B]' : 'text-[#E87932]'
            }`}
          >
            Bespoke Fitting &bull; Mumbai
          </span>
        )}
      </div>
    </div>
  );
};

export default BrandLogo;
