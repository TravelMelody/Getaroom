import { Clock, Radio } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UAS_DATES, formatShortClock, toDateKey } from '../data/schedules';

const TIME_PRESETS = ['07:55', '08:30', '12:55', '13:30'];

export function TimeSimulatorBar({ onDone }: { onDone?: () => void }) {
  const { effectiveNow, isSimulated, setSimulatedDateTime } = useApp();

  const currentDate = toDateKey(effectiveNow);
  const currentTime = formatShortClock(effectiveNow);

  const applyDateTime = (date: string, time: string) => {
    setSimulatedDateTime(`${date}T${time}`);
  };

  return (
    <div className="bg-[#fefefe] border-[1.3px] border-[#18364d] rounded-[18px] p-2.5 shadow-lg text-[#18364d]">
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5 text-[11px] font-bold">
          <Clock className="w-3.5 h-3.5 text-[#356c96]" />
          <span>Simulasi Waktu UAS</span>
        </div>

        <button
          type="button"
          onClick={() => {
            setSimulatedDateTime(null);
            onDone?.();
          }}
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border transition cursor-pointer ${
            !isSimulated
              ? 'bg-[#356c96] text-[#fefefe] border-[#18364d]'
              : 'bg-[#dfedfa] text-[#18364d] border-[#18364d]/30 hover:bg-[#cde2f7]'
          }`}
        >
          <Radio className="w-3 h-3" />
          Live Sekarang
        </button>
      </div>

      <div className="flex items-center gap-1.5">
        <select
          aria-label="Pilih tanggal UAS"
          value={UAS_DATES.some((d) => d.date === currentDate) ? currentDate : '2026-12-10'}
          onChange={(e) => applyDateTime(e.target.value, currentTime)}
          className="flex-1 h-[32px] px-2 rounded-[10px] bg-[#f4f9fe] border border-[#18364d]/40 text-[11px] font-semibold text-[#18364d] focus:outline-none"
        >
          {UAS_DATES.map((d) => (
            <option key={d.date} value={d.date}>
              {d.label}
            </option>
          ))}
        </select>

        <input
          type="time"
          aria-label="Pilih jam simulasi"
          value={currentTime}
          onChange={(e) => {
            if (e.target.value) applyDateTime(currentDate, e.target.value);
          }}
          className="h-[32px] px-2 rounded-[10px] bg-[#f4f9fe] border border-[#18364d]/40 text-[11px] font-semibold text-[#18364d] focus:outline-none"
        />
      </div>

      <div className="mt-2 grid grid-cols-4 gap-1.5">
        {TIME_PRESETS.map((preset) => {
          const active = isSimulated && currentTime === preset;
          return (
            <button
              key={preset}
              type="button"
              onClick={() =>
                applyDateTime(
                  UAS_DATES.some((d) => d.date === currentDate) ? currentDate : '2026-12-10',
                  preset
                )
              }
              className={`h-[26px] rounded-[9px] text-[10.5px] font-semibold border transition cursor-pointer ${
                active
                  ? 'bg-[#8fbbe3] text-[#18364d] border-[#18364d]'
                  : 'bg-[#f4f9fe] text-[#18364d] border-[#18364d]/25 hover:bg-[#dfedfa]'
              }`}
            >
              {preset}
            </button>
          );
        })}
      </div>
    </div>
  );
}
