import { BellOff, CheckCheck, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface NotificationSheetProps {
  open: boolean;
  onClose: () => void;
}

export function NotificationSheet({ open, onClose }: NotificationSheetProps) {
  const { notifications, notificationsEnabled, markNotificationsRead } = useApp();

  if (!open) return null;

  return (
    <div
      className="absolute inset-0 z-50 flex flex-col justify-end bg-[#18364d]/25 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="bg-[#f4f9fe] border-t-[1.5px] border-[#18364d] rounded-t-[26px] px-6 pt-4 pb-6 max-h-[70%] flex flex-col animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-1 bg-[#18364d]/25 rounded-full mx-auto mb-3" />

        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#526b7f]">
              Pemberitahuan
            </p>
            <h3 className="font-display font-extrabold text-[20px] text-[#18364d]">
              Notifikasi Kampus
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {notificationsEnabled && notifications.some((n) => !n.read) && (
              <button
                type="button"
                onClick={markNotificationsRead}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#dfedfa] text-[#18364d] text-[11px] font-semibold cursor-pointer hover:bg-[#cfe3f7]"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                Tandai dibaca
              </button>
            )}
            <button
              type="button"
              aria-label="Tutup notifikasi"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#fefefe] border border-[#18364d]/30 flex items-center justify-center text-[#18364d] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar space-y-2.5">
          {!notificationsEnabled ? (
            <div className="bg-[#fefefe] border-[1.2px] border-[#18364d] rounded-[18px] p-5 text-center">
              <BellOff className="w-7 h-7 mx-auto text-[#526b7f] mb-2" />
              <p className="font-display font-bold text-[15px] text-[#18364d]">
                Notifikasi sedang nonaktif
              </p>
              <p className="mt-1 text-[12px] text-[#526b7f]">
                Aktifkan kembali lewat Profil &gt; Pengaturan untuk melihat update ruang.
              </p>
            </div>
          ) : (
            notifications.map((item) => (
              <div
                key={item.id}
                className={`border-[1.2px] border-[#18364d] rounded-[18px] p-3.5 transition ${
                  item.read ? 'bg-[#fefefe]' : 'bg-[#dfedfa]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-display font-extrabold text-[14px] text-[#18364d]">
                    {item.title}
                  </p>
                  <span className="text-[10px] font-medium text-[#526b7f] shrink-0">
                    {item.timeLabel}
                  </span>
                </div>
                <p className="mt-1 text-[12px] text-[#526b7f] leading-relaxed">{item.body}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
