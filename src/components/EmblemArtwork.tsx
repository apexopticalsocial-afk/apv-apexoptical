import { useState } from 'react';

type ArtworkVariant = 'apex-emblem' | 'karoo-botanicals' | 'pulse-grid';

interface SmartArtworkProps {
  src: string;
  alt: string;
  className?: string;
  variant: ArtworkVariant;
}

export function SmartArtwork({ src, alt, className = '', variant }: SmartArtworkProps) {
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        onError={() => setFailed(true)}
      />
    );
  }

  if (variant === 'apex-emblem') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} relative flex items-center justify-center bg-[#070B16] overflow-hidden`}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              'radial-gradient(circle at 30% 25%, rgba(6,240,216,0.35), transparent 55%), radial-gradient(circle at 75% 75%, rgba(236,72,153,0.35), transparent 55%)',
          }}
        />
        <svg viewBox="0 0 240 240" className="w-4/5 h-4/5 relative z-10" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="emblemGradMain" x1="30" y1="20" x2="210" y2="210" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#06F0D8" />
              <stop offset="50%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
            <linearGradient id="emblemIrisGrad" x1="75" y1="100" x2="165" y2="165" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C0FFF3" />
              <stop offset="50%" stopColor="#06F0D8" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <circle cx="120" cy="120" r="96" stroke="url(#emblemGradMain)" strokeWidth="1.2" strokeDasharray="6 6" opacity="0.55" />
          <circle cx="120" cy="120" r="76" stroke="#06F0D8" strokeWidth="0.75" opacity="0.25" />
          <path d="M120 30L198 186H162L120 100L78 186H42L120 30Z" fill="url(#emblemGradMain)" />
          <path d="M120 30L148 112H92L120 30Z" fill="#C0FFF3" opacity="0.22" />
          <ellipse cx="120" cy="136" rx="46" ry="27" fill="#080E1C" stroke="url(#emblemGradMain)" strokeWidth="5" />
          <circle cx="120" cy="136" r="16" fill="url(#emblemIrisGrad)" />
          <circle cx="120" cy="136" r="7" fill="#080E1C" />
          <circle cx="126" cy="130" r="3" fill="#FFFFFF" opacity="0.9" />
          <path d="M36 120H54M186 120H204M120 14V24M120 202V220" stroke="#06F0D8" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        </svg>
      </div>
    );
  }

  if (variant === 'karoo-botanicals') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} bg-[#080E1C] p-md flex flex-col justify-between circuit-grid`}
      >
        <div className="w-full h-full rounded-md bg-[#111827] border border-outline-variant p-md flex flex-col justify-between shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between border-b border-outline-variant pb-xs">
            <div className="flex items-center gap-xs">
              <span className="w-2 h-2 rounded-full bg-apex-magenta" />
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="w-2 h-2 rounded-full bg-apex-cyan" />
            </div>
            <span className="font-mono text-[10px] text-apex-cyan">karoobotanicals.co.za</span>
            <span className="px-xs py-0.5 rounded-sm bg-surface-container-high text-[9px] font-mono text-apex-pink">
              SHOPIFY
            </span>
          </div>

          <div className="grid grid-cols-12 gap-sm my-auto items-center">
            <div className="col-span-7 flex flex-col gap-xs">
              <span className="text-[9px] font-label uppercase tracking-widest text-apex-cyan">
                KAROO APOTHECARY
              </span>
              <div className="text-xs sm:text-sm font-display font-bold text-on-surface leading-tight">
                Pure Fynbos &amp; Botanical Skincare
              </div>
              <div className="flex items-center gap-xs mt-xs">
                <span className="px-sm py-1 rounded-sm bg-primary-container text-on-primary-container text-[9px] font-label font-bold">
                  Shop Collection
                </span>
                <span className="px-sm py-1 rounded-sm border border-outline-variant text-[9px] font-mono text-on-surface-variant">
                  48 SKUs
                </span>
              </div>
            </div>
            <div className="col-span-5 grid grid-cols-2 gap-xs">
              <div className="h-16 rounded-sm bg-gradient-to-br from-apex-cyan/20 to-apex-cobalt/20 border border-apex-cyan/40 flex flex-col items-center justify-center p-xs">
                <span className="material-symbols-outlined text-apex-cyan text-base">spa</span>
                <span className="font-mono text-[9px] text-on-surface mt-1">R340</span>
              </div>
              <div className="h-16 rounded-sm bg-gradient-to-br from-apex-magenta/20 to-apex-violet/20 border border-apex-magenta/40 flex flex-col items-center justify-center p-xs">
                <span className="material-symbols-outlined text-apex-pink text-base">water_drop</span>
                <span className="font-mono text-[9px] text-on-surface mt-1">R495</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-xs border-t border-outline-variant text-[9px] font-mono text-on-surface-variant">
            <span>PayFast • Yoco Ready</span>
            <span className="text-apex-cyan">Checkout 2.1s</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`${className} bg-[#080E1C] p-md flex items-center justify-center circuit-grid`}
    >
      <div className="w-full h-full rounded-md bg-[#121928] border border-outline-variant p-md flex flex-col justify-between shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-sm">
            <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-apex-cyan via-apex-cobalt to-apex-magenta flex items-center justify-center">
              <span className="material-symbols-outlined text-surface-dim text-base">bolt</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xs text-on-surface tracking-wide">
                PULSE GRID
              </span>
              <span className="font-mono text-[9px] text-apex-cyan">SOLAR TECH • CPT</span>
            </div>
          </div>
          <span className="font-mono text-[9px] text-apex-pink border border-apex-magenta/50 px-xs py-0.5 rounded-sm">
            BRAND SYSTEM v2
          </span>
        </div>

        <div className="grid grid-cols-3 gap-sm my-auto">
          <div className="col-span-2 rounded-sm bg-surface-container-lowest border border-outline-variant p-sm flex flex-col justify-between">
            <span className="font-mono text-[9px] text-outline">STATIONERY &amp; TYPE</span>
            <div className="font-display font-extrabold text-sm text-on-surface">
              Aa Bb Cc <span className="text-apex-cyan">012</span>
            </div>
            <div className="h-1 w-full rounded-full bg-gradient-to-r from-apex-cyan via-apex-cobalt to-apex-magenta mt-xs" />
          </div>
          <div className="col-span-1 rounded-sm bg-surface-container-lowest border border-outline-variant p-sm flex flex-col justify-between">
            <span className="font-mono text-[9px] text-outline">PALETTE</span>
            <div className="flex items-center gap-xs">
              <span className="w-3.5 h-3.5 rounded-full bg-apex-cyan" />
              <span className="w-3.5 h-3.5 rounded-full bg-apex-cobalt" />
              <span className="w-3.5 h-3.5 rounded-full bg-apex-magenta" />
            </div>
            <span className="font-mono text-[8px] text-on-surface-variant">#06F0D8</span>
          </div>
        </div>
      </div>
    </div>
  );
}
