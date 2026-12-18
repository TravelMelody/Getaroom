import React from 'react';
import classroomImg from '../assets/classroom.png';
import heartFilled from '../assets/icon-heart-badge-filled.svg';
import heartOutline from '../assets/icon-heart-badge-outline.svg';
import type { Room } from '../types';

interface RoomCardProps {
  room: Room;
  subtitle?: string;
  onClick: () => void;
  actionType?: 'plus' | 'heart';
  isFavorite?: boolean;
  onActionClick?: (e: React.MouseEvent) => void;
  badgeText?: string;
  badgeTone?: 'available' | 'occupied' | 'mine';
}

export function RoomCard({
  room,
  subtitle = 'Lihat detail ruang',
  onClick,
  actionType = 'plus',
  isFavorite = false,
  onActionClick,
  badgeText,
  badgeTone = 'available',
}: RoomCardProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      className="w-full bg-[#fefefe] border-[1.2px] border-[#18364d] rounded-[20px] p-2.5 flex items-center gap-3 cursor-pointer hover:bg-[#f9fcff] active:scale-[0.99] transition text-left"
    >
      <div className="w-[83px] h-[64px] rounded-[13px] bg-[#dfedfa] flex items-center justify-center p-1 shrink-0 overflow-hidden">
        <img
          src={classroomImg}
          alt={room.name}
          className="w-full h-full object-cover rounded-[10px]"
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-display font-extrabold text-[17px] leading-tight text-[#18364d] truncate">
            {room.name}
          </h3>
          {badgeText && (
            <span
              className={`shrink-0 px-2 py-0.5 rounded-full text-[9.5px] font-semibold ${
                badgeTone === 'occupied'
                  ? 'bg-[#fde8e8] text-[#b91c1c]'
                  : badgeTone === 'mine'
                    ? 'bg-[#356c96] text-[#fefefe]'
                    : 'bg-[#dfedfa] text-[#18364d]'
              }`}
            >
              {badgeText}
            </span>
          )}
        </div>
        <p className="mt-1 text-[11px] text-[#526b7f] leading-snug truncate">{subtitle}</p>
        <p className="mt-0.5 text-[10px] text-[#4b83b0] font-medium truncate">
          Lt. {room.floor} · {room.facilities.join(' · ')}
        </p>
      </div>

      {actionType === 'heart' ? (
        <button
          type="button"
          aria-label={isFavorite ? 'Hapus dari favorit' : 'Tambah ke favorit'}
          onClick={(e) => {
            e.stopPropagation();
            onActionClick?.(e);
          }}
          className="w-[32px] h-[32px] shrink-0 flex items-center justify-center rounded-[12px] hover:scale-105 active:scale-95 transition cursor-pointer"
        >
          <img
            src={isFavorite ? heartFilled : heartOutline}
            alt=""
            className="w-[31px] h-[31px]"
          />
        </button>
      ) : (
        <button
          type="button"
          aria-label={`Buka detail ${room.name}`}
          onClick={(e) => {
            e.stopPropagation();
            if (onActionClick) {
              onActionClick(e);
            } else {
              onClick();
            }
          }}
          className="w-[31px] h-[31px] shrink-0 rounded-[12px] bg-[#dfedfa] hover:bg-[#cde2f7] flex items-center justify-center font-display font-extrabold text-[20px] leading-none text-[#18364d] cursor-pointer transition"
        >
          +
        </button>
      )}
    </div>
  );
}
