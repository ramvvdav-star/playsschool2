import React, { useState } from 'react';
import { Flower2 } from 'lucide-react';

export function DaffodilEmblem({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#FFF9EC" stroke="#FFD84D" strokeWidth="2.5" />
      <path
        d="M32 10C36 16 37 22 32 25C27 22 28 16 32 10Z"
        fill="#FFD84D"
        stroke="#26354A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M53 25C46 27 40 27 38 32C42 36 48 34 53 25Z"
        fill="#FFD84D"
        stroke="#26354A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M45 49C40 43 37 38 32 39C31 44 37 49 45 49Z"
        fill="#FFD84D"
        stroke="#26354A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M19 49C27 49 33 44 32 39C27 38 24 43 19 49Z"
        fill="#FFD84D"
        stroke="#26354A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M11 25C16 34 22 36 26 32C24 27 18 27 11 25Z"
        fill="#FFD84D"
        stroke="#26354A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="8" fill="#FF9A62" stroke="#26354A" strokeWidth="1.75" />
      <circle cx="32" cy="32" r="3.2" fill="#FFF9EC" />
    </svg>
  );
}

export function ButterflyDoodle({ className = 'w-10 h-10', color = '#F7B8C9' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M31 31C23 18 9 16 10 27C11 35 23 36 31 33Z"
        fill={color}
        stroke="#26354A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M33 31C41 18 55 16 54 27C53 35 41 36 33 33Z"
        fill={color}
        stroke="#26354A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M31 34C22 36 14 45 20 50C26 54 31 44 31 34Z"
        fill="#FFD84D"
        stroke="#26354A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M33 34C42 36 50 45 44 50C38 54 33 44 33 34Z"
        fill="#FFD84D"
        stroke="#26354A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M32 22V44" stroke="#26354A" strokeWidth="3" strokeLinecap="round" />
      <path d="M32 22C29 17 26 15 24 16" stroke="#26354A" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M32 22C35 17 38 15 40 16" stroke="#26354A" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function RainbowDoodle({ className = 'w-20 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 70" fill="none" className={className} aria-hidden="true">
      <path d="M12 60C12 31.281 33.49 8 60 8C86.51 8 108 31.281 108 60" stroke="#FF9A62" strokeWidth="8" strokeLinecap="round" />
      <path d="M22 60C22 36.804 39.013 18 60 18C80.987 18 98 36.804 98 60" stroke="#FFD84D" strokeWidth="8" strokeLinecap="round" />
      <path d="M32 60C32 42.327 44.536 28 60 28C75.464 28 88 42.327 88 60" stroke="#79B982" strokeWidth="8" strokeLinecap="round" />
      <path d="M42 60C42 47.85 50.059 38 60 38C69.941 38 78 47.85 78 60" stroke="#8CCDF0" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

export function WaveDivider({ fill = '#FFFFFF', flip = false }: { fill?: string; flip?: boolean }) {
  return (
    <div className={`w-full overflow-hidden leading-none select-none ${flip ? 'rotate-180' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 1440 72" fill="none" preserveAspectRatio="none" className="w-full h-10 sm:h-14 block">
        <path
          d="M0 36C180 72 360 0 540 36C720 72 900 12 1080 36C1260 60 1350 24 1440 36V72H0V36Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export function StoryImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  accentColor = '#FFD84D',
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  accentColor?: string;
}) {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FFF9EC] to-white border border-[#26354A]/10 ${className}`}
        style={{ backgroundColor: `${accentColor}20` }}
      >
        <Flower2 className="w-10 h-10 text-[#26354A]/60 mb-2" />
        <p className="font-display font-semibold text-sm text-[#26354A]">{fallbackTitle || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}
