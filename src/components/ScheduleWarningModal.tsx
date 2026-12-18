import { AlertTriangle, BellRing } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function ScheduleWarningModal() {
  const { activeScheduleWarning, dismissActiveScheduleWarning, showSplash, navigate } = useApp();

  if (!activeScheduleWarning || showSplash) return null;

  const isStarted = activeScheduleWarning.kind === 'started';

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center px-6 bg-[#f4f9fe]/60 backdrop-blur-[4px]"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-[327px] bg-[#dfedfa] border-[1.2px] border-[#18364d] rounded-[24px] px-5 py-5 shadow-[0_18px_40px_rgba(24,54,77,0.22)] animate-modal-pop">
        <div className="flex flex-col items-center text-center">
          <div
            className={`w-12 h-12 rounded-full border-[1.2px] border-[#18364d] flex items-center justify-center ${
              isStarted ? 'bg-[#fde8e8] text-[#b91c1c]' : 'bg-[#fef3c7] text-[#b45309]'
            }`}
          >
            {isStarted ? (
              <AlertTriangle className="w-6 h-6 stroke-[2.2]" />
            ) : (
              <BellRing className="w-6 h-6 stroke-[2.2]" />
            )}
          </div>

          <h2 className="mt-3 font-display font-extrabold text-[19px] leading-[1.3] text-[#18364d]">
            {isStarted
              ? 'Jadwal Ruangan Telah Dimulai!'
              : `Ruang Dipakai ${activeScheduleWarning.minutesLeft ?? 5} Menit Lagi!`}
          </h2>

          <div className="mt-3 w-full bg-[#fefefe] border border-[#18364d]/30 rounded-[14px] p-3 text-left">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display font-extrabold text-[14px] text-[#18364d]">
                {activeScheduleWarning.roomName}
              </span>
              <span className="text-[11px] font-semibold text-[#356c96]">
                {activeScheduleWarning.startTime} - {activeScheduleWarning.endTime}
              </span>
            </div>
            <p className="mt-1 text-[12px] font-semibold text-[#18364d]">
              {activeScheduleWarning.mataKuliah}
            </p>
            <p className="text-[11px] text-[#526b7f]">{activeScheduleWarning.rombel}</p>
          </div>

          <p className="mt-3 text-[11.5px] leading-[1.45] text-[#526b7f]">
            Check-in kamu tetap aktif (tidak diakhiri otomatis). Jangan lupa check-out bila sudah
            selesai.
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={dismissActiveScheduleWarning}
            className="h-[44px] rounded-[15px] bg-[#356c96] hover:bg-[#2c5c80] border-[1.2px] border-[#18364d] shadow-[0_3px_0_0_#17364d] active:translate-y-[1px] font-semibold text-[13.5px] text-[#fefefe] transition cursor-pointer"
          >
            Mengerti
          </button>

          <button
            type="button"
            onClick={() => {
              dismissActiveScheduleWarning();
              navigate('riwayat', { resetStack: true });
            }}
            className="h-[44px] rounded-[15px] bg-[#fefefe] hover:bg-[#f4f9fe] border-[1.2px] border-[#18364d] font-semibold text-[13.5px] text-[#18364d] transition active:translate-y-[1px] cursor-pointer"
          >
            Ke Riwayat
          </button>
        </div>
      </div>
    </div>
  );
}
