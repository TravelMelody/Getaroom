import React from 'react';
import { BatteryFull, Wifi } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatShortClock } from '../data/schedules';
import { ScheduleWarningModal } from './ScheduleWarningModal';

interface MobileShellProps {
  children: React.ReactNode;
  overlay?: React.ReactNode;
  backgroundClass?: string;
  blueStatusBar?: boolean;
}

export function MobileShell({
  children,
  overlay,
  backgroundClass = 'bg-gradient-to-b from-[#f4f9fe] from-[52%] to-[#dfedfa]',
  blueStatusBar = false,
}: MobileShellProps) {
  const { toast, effectiveNow, isSimulated } = useApp();

  const statusClock = formatShortClock(effectiveNow);

  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center justify-center sm:py-3 sm:px-4">
      {/* Mobile Device Frame */}
      <div
        className={`relative w-full h-[100dvh] sm:w-[390px] sm:h-[min(844px,calc(100dvh-52px))] sm:rounded-[34px] sm:border-[2.5px] sm:border-[#18364d] sm:shadow-[0_24px_60px_rgba(24,54,77,0.22)] overflow-hidden flex flex-col ${backgroundClass}`}
      >
        {/* Top Status Bar (stays on top of overlay transparently) */}
        <header
          className={`relative z-40 flex items-center justify-between px-6 pt-3 pb-1.5 shrink-0 select-none transition-colors duration-300 ${
            blueStatusBar ? 'bg-[#356c96] text-[#fefefe]' : 'text-[#18364d]'
          }`}
        >
          <div className="flex items-center gap-1.5">
            <span className="text-[12px] font-semibold leading-none">{statusClock}</span>
            {isSimulated && (
              <span
                className={`px-1.5 py-0.5 rounded-full text-[8.5px] font-bold leading-none ${
                  blueStatusBar ? 'bg-[#dfedfa] text-[#18364d]' : 'bg-[#356c96] text-[#fefefe]'
                }`}
              >
                SIM
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <div className="flex items-end gap-[2px] h-2.5">
              <span className="w-[2.5px] h-1 bg-current rounded-full" />
              <span className="w-[2.5px] h-1.5 bg-current rounded-full" />
              <span className="w-[2.5px] h-2.5 bg-current rounded-full" />
            </div>
            <Wifi className="w-3.5 h-3.5 stroke-[2.2]" />
            <BatteryFull className="w-4 h-4 stroke-[2.1]" />
          </div>
        </header>

        {/* Main Screen Content */}
        <main className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
          {children}
        </main>

        {/* Full-screen Overlay (e.g. Splash Cross-Dissolve) */}
        {overlay && (
          <div className="absolute inset-0 z-30 flex flex-col pointer-events-auto">
            {overlay}
          </div>
        )}

        {/* Active Check-In Schedule Warning Popup */}
        <ScheduleWarningModal />

        {/* In-frame Toast Notification */}
        {toast && (
          <div className="pointer-events-none absolute bottom-[94px] left-4 right-4 z-50 flex justify-center animate-fade-slide-up">
            <div
              className={`px-3.5 py-2.5 rounded-[14px] border-[1.2px] text-[12px] font-semibold shadow-md backdrop-blur-sm max-w-[342px] text-center ${
                toast.tone === 'error'
                  ? 'bg-[#fef2f2] border-[#d74f52] text-[#b91c1c]'
                  : toast.tone === 'success'
                    ? 'bg-[#18364d] border-[#18364d] text-[#fefefe]'
                    : 'bg-[#fefefe] border-[#18364d] text-[#18364d]'
              }`}
            >
              {toast.message}
            </div>
          </div>
        )}
      </div>

      {/* Subtle Prototype Disclaimer outside frame on Desktop */}
      <p className="hidden sm:block mt-2.5 max-w-[390px] text-center text-[10.5px] leading-snug text-[#18364d]/70 px-2">
        Hanya prototype untuk keperluan tugas perkuliahan. Data yang digunakan mungkin sudah tidak
        relevan.
      </p>
    </div>
  );
}
