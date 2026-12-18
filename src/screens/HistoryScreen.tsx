import { useState } from 'react';
import { LogOut } from 'lucide-react';
import { ConfirmModal } from '../components/ConfirmModal';
import { RoomCard } from '../components/RoomCard';
import { useApp } from '../context/AppContext';

export function HistoryScreen() {
  const {
    rooms,
    activeCheckIn,
    checkInHistory,
    checkOutActiveRoom,
    openRoomDetail,
    navigate,
  } = useApp();

  const [checkoutConfirmOpen, setCheckoutConfirmOpen] = useState(false);

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-b from-[#f4f9fe] from-[52%] to-[#dfedfa]">
      {/* Fixed Header */}
      <div className="shrink-0 px-6 pt-3 pb-2.5 bg-[#f4f9fe]/95 border-b border-[#dfedfa]">
        <p className="text-[11px] font-medium text-[#526b7f]">Belum bisa move on ya? :P</p>
        <h1 className="font-display font-extrabold text-[26px] leading-[1.2] text-[#18364d]">
          Mau liat lagi?
        </h1>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 min-h-0 px-6 pt-3 pb-4 overflow-y-auto no-scrollbar">
        {/* Active Check-In Section */}
        {activeCheckIn && (
          <div className="mb-6">
            <div className="inline-flex items-center h-[30px] px-3.5 rounded-[12px] bg-[#8fbbe3] text-[11px] font-semibold text-[#18364d]">
              CHECK - IN AKTIF
            </div>

            <div
              onClick={() => openRoomDetail(activeCheckIn.roomId)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') openRoomDetail(activeCheckIn.roomId);
              }}
              className="mt-3 bg-[#356c96] rounded-[22px] p-4 flex items-center justify-between cursor-pointer hover:bg-[#2e6087] transition shadow-sm"
            >
              <div>
                <p className="text-[11px] font-medium text-[#fefefe]/90">Sedang digunakan</p>
                <p className="mt-0.5 font-display font-bold text-[25px] leading-tight text-[#fefefe]">
                  {activeCheckIn.roomName}
                </p>
                <p className="mt-1 text-[13px] text-[#fefefe]/95">
                  {activeCheckIn.startTime} - {activeCheckIn.endTime}
                </p>
              </div>

              <button
                type="button"
                aria-label="Check-out ruangan"
                onClick={(e) => {
                  e.stopPropagation();
                  setCheckoutConfirmOpen(true);
                }}
                className="w-[44px] h-[44px] rounded-[15px] bg-[#dfedfa] hover:bg-[#fefefe] flex items-center justify-center text-[#18364d] cursor-pointer transition shrink-0"
              >
                <LogOut className="w-5 h-5 stroke-[2.2]" />
              </button>
            </div>
          </div>
        )}

        {/* Past Check-in History */}
        <div>
          <h2 className="font-display font-extrabold text-[22px] text-[#18364d] mb-3">
            Riwayat check - in
          </h2>

          {checkInHistory.length === 0 ? (
            <div className="bg-[#fefefe] border-[1.2px] border-[#18364d] rounded-[20px] p-5 text-center">
              <p className="font-display font-bold text-[16px] text-[#18364d]">
                Belum ada riwayat check-in
              </p>
              <p className="mt-1 text-[12px] text-[#526b7f]">
                Temukan ruang kosong pertamamu sekarang.
              </p>
              <button
                type="button"
                onClick={() => navigate('ruang')}
                className="mt-3 px-4 py-2 rounded-[14px] bg-[#356c96] text-[#fefefe] text-[12px] font-semibold cursor-pointer"
              >
                Cari Ruang
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {checkInHistory.map((item) => {
                const room = rooms.find((r) => r.id === item.roomId) ?? {
                  id: item.roomId,
                  code: item.roomName.split(' ')[1] ?? item.roomName,
                  name: item.roomName,
                  building: item.building,
                  floor: item.floor,
                  facilities: ['AC', 'Stopkontak'],
                  capacity: 34,
                  tagline: 'Satu ruang untuk ide-ide besarmu.',
                };
                return (
                  <RoomCard
                    key={item.id}
                    room={room}
                    subtitle={`Selesai digunakan · ${item.dateLabel} (${item.startTime} - ${item.endTime})`}
                    onClick={() => openRoomDetail(room.id)}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        open={checkoutConfirmOpen}
        title="Apakah anda yakin untuk mengakhiri check-in?"
        confirmLabel="Yakin"
        cancelLabel="Batal"
        showLogoutIcon
        onConfirm={() => {
          setCheckoutConfirmOpen(false);
          checkOutActiveRoom();
        }}
        onCancel={() => setCheckoutConfirmOpen(false)}
      />
    </div>
  );
}
