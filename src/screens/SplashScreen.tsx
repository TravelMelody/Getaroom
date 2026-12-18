import { useEffect, useRef, useState } from 'react';
import { SplashDoorMascot, type SplashPhase } from '../components/MascotAssets';

interface SplashScreenProps {
  onStartExit: () => void;
  onComplete: () => void;
}

export function SplashScreen({ onStartExit, onComplete }: SplashScreenProps) {
  const [phase, setPhase] = useState<SplashPhase>('closed');
  const [exiting, setExiting] = useState(false);
  const exitedRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);

  const triggerExit = () => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    setExiting(true);
    onStartExit();
    exitTimerRef.current = window.setTimeout(() => {
      onComplete();
    }, 620);
  };

  useEffect(() => {
    const t1 = window.setTimeout(() => setPhase('open'), 550);
    const t2 = window.setTimeout(() => setPhase('peek'), 1200);
    const t3 = window.setTimeout(() => {
      triggerExit();
    }, 3350);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={triggerExit}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') triggerExit();
      }}
      style={{
        transition:
          'opacity 620ms cubic-bezier(0.4, 0, 0.2, 1), transform 620ms cubic-bezier(0.4, 0, 0.2, 1), filter 620ms cubic-bezier(0.4, 0, 0.2, 1)',
      }}
      className={`flex-1 flex flex-col items-center px-6 pt-12 pb-3 bg-gradient-to-b from-[#dfedfa] from-[64.42%] to-[#8fbbe3] cursor-pointer select-none ${
        exiting
          ? 'opacity-0 scale-[1.04] blur-[2px] pointer-events-none'
          : 'opacity-100 scale-100 blur-0'
      }`}
    >
      {/* Top breathing spacer (~24% screen position for Getaroom title) */}
      <div className="flex-[1.35] min-h-[24px]" />

      {/* Title & Tagline */}
      <div className="text-center shrink-0">
        <h1 className="font-display font-extrabold text-[40px] leading-[1.15] text-[#18364d] tracking-tight">
          Getaroom
        </h1>
        <p className="mt-2 text-[14px] leading-[1.4] text-[#526b7f]">
          Ruang nyaman, ide bermunculan.
        </p>
      </div>

      {/* Spacer between title and doorway */}
      <div className="flex-[0.75] min-h-[16px]" />

      {/* 3D Animated Door + Peeking Kitty */}
      <div className="shrink-0">
        <SplashDoorMascot phase={phase} />
      </div>

      {/* Spacer between doorway and pill */}
      <div className="flex-[0.75] min-h-[16px]" />

      {/* Tagline Pill */}
      <div className="shrink-0 w-[252px] h-[28px] bg-[#fefefe] rounded-[14px] flex items-center justify-center shadow-[0_2px_8px_rgba(24,54,77,0.06)]">
        <span className="text-[11px] font-medium tracking-[0.04em] text-[#18364d]">
          CARI &nbsp;·&nbsp; TEMUKAN &nbsp;·&nbsp; TEMPATI
        </span>
      </div>

      {/* Bottom breathing spacer */}
      <div className="flex-[1.35] min-h-[24px]" />

      {/* Minimal Footer matching Figma */}
      <div className="w-full flex flex-col items-center shrink-0">
        <p className="text-[11px] text-[#526b7f] mb-4">@kelompok 11</p>
        <div className="w-[123px] h-[4px] rounded-[2px] bg-[#18364d]" />
      </div>
    </div>
  );
}
