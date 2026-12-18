import { useState } from 'react';
import { AlertCircle, CalendarClock, Monitor } from 'lucide-react';
import classroomImg from '../assets/classroom.png';
import heartFilled from '../assets/icon-heart-badge-filled.svg';
import heartOutline from '../assets/icon-heart-badge-outline.svg';
import iconPlug from '../assets/icon-plug.svg';
import iconSnowflake from '../assets/icon-snowflake.svg';
import { useApp } from '../context/AppContext';
import { formatIndonesianDate, toMinutes } from '../data/schedules';

export function RoomDetailScreen() {
  const {
    selectedRoom,
    favorites,
    toggleFavorite,
    effectiveNow,
    getRoomStatus,
    isRoomOccupied,
    isRoomOccupiedByMe,
    checkInRoom,
    goBack,
    navigate,
  } = useApp();

  const [soonConfirmOpen, setSoonConfirmOpen] = useState(false);

  const isFav = favorites.includes(selectedRoom.id);
  const status = getRoomStatus(selectedRoom.id);
  const occupied = isRoomOccupied(selectedRoom);
  const occupiedByMe = isRoomOccupiedByMe(selectedRoom);
  const nowMins = effectiveNow.getHours() * 60 + effectiveNow.getMinutes();

  const handlePrimaryCta = () => {
    if (occupiedByMe) {
      navigate('riwayat', { resetStack: true });
      return;
    }
    if (!occupied) {
      if (status.isStartingSoon && status.nextSchedule) {
        setSoonConfirmOpen(true);
        return;
      }
      checkInRoom(selectedRoom.id);
    }
  };

  return (
    <div className="relative flex-1 flex flex-col min-h-0">
      {/* Fixed Top Header */}
      <div className="shrink-0 px-6 pt-3 pb-2.5 bg-[#f4f9fe]/95 border-b border-[#dfedfa]">
        <button
          type="button"
          onClick={goBack}
          className="self-start text-[11px] font-medium text-[#526b7f] hover:text-[#18364d] cursor-pointer"
        >
          ‹ &nbsp;KEMBALI
        </button>

        <h1 className="mt-1 font-display font-extrabold text-[26px] leading-[1.2] text-[#18364d]">
          Check-in ruangan
        </h1>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 min-h-0 px-6 pt-3 pb-4 overflow-y-auto no-scrollbar">
        {/* Classroom Hero Image */}
        <div className="w-full h-[185px] rounded-[24px] bg-[#dfedfa] border-[1.2px] border-[#18364d] overflow-hidden shrink-0">
          <img
            src={classroomImg}
            alt={selectedRoom.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Status + Facility Icons + Favorite */}
        <div className="mt-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <div
              className={`h-[30px] px-3 rounded-[12px] flex items-center text-[11px] font-medium ${
                occupiedByMe
                  ? 'bg-[#356c96] text-[#fefefe]'
                  : status.isScheduledNow
                    ? 'bg-[#fde8e8] text-[#b91c1c]'
                    : status.isStartingSoon
                      ? 'bg-[#fef3c7] text-[#92400e]'
                      : 'bg-[#dfedfa] text-[#18364d]'
              }`}
            >
              {occupiedByMe
                ? 'Sedang kamu pakai (•ᴗ•)'
                : status.isScheduledNow
                  ? 'Sedang dipakai UAS'
                  : status.isStartingSoon
                    ? `Dipakai ${status.minutesUntilNext} menit lagi!`
                    : 'Ruangan tersedia (>ᴗ•) !'}
            </div>

            {selectedRoom.facilities.includes('AC') && (
              <div
                title="AC"
                className="w-[30px] h-[30px] rounded-[12px] bg-[#fefefe] border border-[#dfedfa] flex items-center justify-center"
              >
                <img src={iconSnowflake} alt="AC" className="w-[19px] h-[19px]" />
              </div>
            )}
            {selectedRoom.facilities.includes('TV') && (
              <div
                title="TV / Layar"
                className="w-[30px] h-[30px] rounded-[12px] bg-[#fefefe] border border-[#dfedfa] flex items-center justify-center"
              >
                <Monitor className="w-[17px] h-[17px] text-[#18364d] stroke-[2]" />
              </div>
            )}
            {selectedRoom.facilities.includes('Stopkontak') && (
              <div
                title="Stopkontak"
                className="w-[30px] h-[30px] rounded-[12px] bg-[#fefefe] border border-[#dfedfa] flex items-center justify-center"
              >
                <img src={iconPlug} alt="Stopkontak" className="w-[18px] h-[18px]" />
              </div>
            )}
          </div>

          <button
            type="button"
            aria-label={isFav ? 'Hapus dari favorit' : 'Simpan ke favorit'}
            onClick={() => toggleFavorite(selectedRoom.id)}
            className="shrink-0 hover:scale-105 active:scale-95 transition cursor-pointer"
          >
            <img
              src={isFav ? heartFilled : heartOutline}
              alt=""
              className="w-[31px] h-[31px]"
            />
          </button>
        </div>

        {/* Room Heading */}
        <h2 className="mt-2.5 font-display font-extrabold text-[32px] leading-[1.15] text-[#18364d]">
          {selectedRoom.name}
        </h2>
        <p className="mt-0.5 text-[13px] text-[#526b7f]">{selectedRoom.tagline}</p>

        {/* Inline 5-Minute Upcoming Warning */}
        {status.isStartingSoon && status.nextSchedule && (
          <div className="mt-3.5 bg-[#fffbeb] border-[1.2px] border-[#d97706] rounded-[20px] px-4 py-3 flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-[#b45309] shrink-0 mt-0.5" />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#b45309]">
                Segera Dipakai · {status.minutesUntilNext} Menit Lagi
              </p>
              <p className="mt-0.5 text-[12px] font-semibold text-[#18364d]">
                UAS {status.nextSchedule.mataKuliah} ({status.nextSchedule.startTime} -{' '}
                {status.nextSchedule.endTime})
              </p>
            </div>
          </div>
        )}

        {/* Active UAS Alert Banner when scheduled right now */}
        {status.isScheduledNow && (
          <div className="mt-3.5 bg-[#fef2f2] border-[1.2px] border-[#d74f52] rounded-[20px] px-4 py-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10.5px] font-bold uppercase tracking-wide text-[#b91c1c]">
                Sedang Berlangsung · UAS
              </span>
              <span className="text-[11px] font-semibold text-[#b91c1c]">
                {status.activeSchedules[0].startTime} - {status.activeSchedules[0].endTime}
              </span>
            </div>
            {status.activeSchedules.map((exam) => (
              <div
                key={exam.no}
                className="mt-1.5 border-t border-[#d74f52]/20 pt-1.5 first:border-t-0 first:pt-0"
              >
                <p className="font-display font-extrabold text-[15px] text-[#18364d]">
                  {exam.mataKuliah}
                </p>
                <p className="text-[11.5px] text-[#526b7f] mt-0.5">
                  {exam.rombel} · Pengawas: {exam.pengawas}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Notice Card */}
        {!status.isScheduledNow && (
          <div className="mt-3.5 bg-[#fefefe] border-[1.2px] border-[#18364d] rounded-[20px] px-4 py-3">
            <h3 className="font-display font-extrabold text-[16px] text-[#18364d]">
              Perhatikan :D
            </h3>
            <p className="mt-1 text-[12px] leading-[1.45] text-[#526b7f]">
              Pastikan kamu sudah berada di ruangan.
              <br />
              Jaga ketenangan dan rapikan setelah dipakai.
            </p>
          </div>
        )}

        {/* Availability Card */}
        <div className="mt-3 bg-[#fefefe] border-[1.2px] border-[#18364d] rounded-[20px] px-4 py-3">
          <h3 className="font-display font-extrabold text-[16px] text-[#18364d]">
            Ketersediaan Ruang
          </h3>
          <div className="mt-1 flex items-center justify-between gap-2 text-[12px] text-[#526b7f]">
            <span className={status.isScheduledNow ? 'font-semibold text-[#b91c1c]' : ''}>
              {status.availabilityText}
            </span>
            <span className="font-medium text-[#4b83b0] shrink-0">
              Kapasitas {selectedRoom.capacity} kursi
            </span>
          </div>
        </div>

        {/* Today's UAS Schedule Card */}
        <div className="mt-3 bg-[#fefefe] border-[1.2px] border-[#18364d] rounded-[20px] px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <CalendarClock className="w-4 h-4 text-[#356c96]" />
              <h3 className="font-display font-extrabold text-[15px] text-[#18364d]">
                Jadwal UAS Hari Ini
              </h3>
            </div>
            <span className="text-[10.5px] font-medium text-[#526b7f]">
              {formatIndonesianDate(effectiveNow)}
            </span>
          </div>

          {status.todaySchedules.length === 0 ? (
            <p className="mt-2 text-[12px] text-[#526b7f]">
              Tidak ada jadwal UAS di ruangan ini hari ini.
            </p>
          ) : (
            <div className="mt-2.5 space-y-2">
              {status.todaySchedules.map((item) => {
                const isActive =
                  toMinutes(item.startTime) <= nowMins && nowMins < toMinutes(item.endTime);
                const isPast = toMinutes(item.endTime) <= nowMins;

                return (
                  <div
                    key={item.no}
                    className={`rounded-[12px] px-3 py-2 border text-[11.5px] ${
                      isActive
                        ? 'bg-[#fde8e8] border-[#d74f52]/50'
                        : isPast
                          ? 'bg-[#f4f9fe]/70 border-[#dfedfa] opacity-70'
                          : 'bg-[#f4f9fe] border-[#dfedfa]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#18364d]">
                        {item.startTime} - {item.endTime}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[9.5px] font-semibold ${
                          isActive
                            ? 'bg-[#d74f52] text-[#fefefe]'
                            : isPast
                              ? 'bg-[#cbd5e1] text-[#18364d]'
                              : 'bg-[#dfedfa] text-[#18364d]'
                        }`}
                      >
                        {isActive ? 'Berlangsung' : isPast ? 'Selesai' : 'Akan datang'}
                      </span>
                    </div>
                    <p className="mt-0.5 font-semibold text-[#18364d]">{item.mataKuliah}</p>
                    <p className="text-[10.5px] text-[#526b7f]">
                      {item.rombel} · {item.pengawas}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Fixed Bottom CTA Bar */}
      <div className="shrink-0 px-6 pt-3 pb-3 bg-[#dfedfa]/95 border-t border-[#18364d]/15">
        <button
          type="button"
          disabled={occupied && !occupiedByMe}
          onClick={handlePrimaryCta}
          className={`w-full h-[50px] rounded-[18px] border-[1.2px] border-[#18364d] shadow-[0_3px_0_0_#17364d] font-semibold text-[14px] tracking-wide transition ${
            occupiedByMe
              ? 'bg-[#1b4463] text-[#fefefe]/75 hover:text-[#fefefe] cursor-pointer active:translate-y-[2px]'
              : occupied
                ? 'bg-[#e88082]/55 text-[#18364d]/70 cursor-not-allowed shadow-none'
                : 'bg-[#356c96] hover:bg-[#2c5c80] text-[#fefefe] cursor-pointer active:translate-y-[2px]'
          }`}
        >
          {occupiedByMe
            ? 'CHECKED - IN (LIHAT RIWAYAT)'
            : status.isScheduledNow
              ? 'SEDANG DIGUNAKAN (UAS)'
              : 'CHECK - IN'}
        </button>

        <div className="mt-3 mx-auto w-[123px] h-[4px] rounded-[2px] bg-[#18364d]" />
      </div>

      {/* Pre-Check-In 5-Minute Confirmation Modal */}
      {soonConfirmOpen && status.nextSchedule && (
        <div
          className="absolute inset-0 z-50 flex items-center justify-center px-6 bg-[#f4f9fe]/60 backdrop-blur-[4px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-[327px] bg-[#dfedfa] border-[1.2px] border-[#18364d] rounded-[24px] px-5 py-5 shadow-[0_18px_40px_rgba(24,54,77,0.22)] animate-modal-pop text-center">
            <div className="w-11 h-11 mx-auto rounded-full bg-[#fef3c7] border-[1.2px] border-[#18364d] flex items-center justify-center text-[#b45309]">
              <AlertCircle className="w-6 h-6" />
            </div>

            <h2 className="mt-3 font-display font-extrabold text-[19px] leading-[1.3] text-[#18364d]">
              Ruangan Segera Dipakai!
            </h2>

            <p className="mt-2 text-[12px] leading-[1.5] text-[#526b7f]">
              <strong className="text-[#18364d]">{selectedRoom.name}</strong> akan dipakai untuk
              UAS <strong className="text-[#18364d]">{status.nextSchedule.mataKuliah}</strong>{' '}
              dalam <strong className="text-[#b45309]">{status.minutesUntilNext} menit lagi</strong>{' '}
              ({status.nextSchedule.startTime} - {status.nextSchedule.endTime}). Tetap lanjutkan
              check-in?
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setSoonConfirmOpen(false);
                  checkInRoom(selectedRoom.id);
                }}
                className="h-[45px] rounded-[15px] bg-[#356c96] hover:bg-[#2c5c80] border-[1.2px] border-[#18364d] shadow-[0_3px_0_0_#17364d] active:translate-y-[1px] font-semibold text-[13px] text-[#fefefe] transition cursor-pointer"
              >
                Tetap Check-in
              </button>

              <button
                type="button"
                onClick={() => setSoonConfirmOpen(false)}
                className="h-[45px] rounded-[15px] bg-[#fefefe] hover:bg-[#f4f9fe] border-[1.2px] border-[#18364d] font-semibold text-[13px] text-[#18364d] transition active:translate-y-[1px] cursor-pointer"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
