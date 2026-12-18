import React, { useMemo, useState } from 'react';
import { Bell, ChevronDown, ChevronUp, Clock, Search } from 'lucide-react';
import iconFilter from '../assets/icon-filter.svg';
import { NotificationSheet } from '../components/NotificationSheet';
import { RoomCard } from '../components/RoomCard';
import { TimeSimulatorBar } from '../components/TimeSimulatorBar';
import { useApp } from '../context/AppContext';
import { BUILDINGS } from '../data/mockRooms';
import { formatIndonesianDate, formatShortClock } from '../data/schedules';
import type { BuildingId } from '../types';

export function HomeScreen() {
  const {
    rooms,
    selectedBuilding,
    selectedFloor,
    setSelectedBuilding,
    setSelectedFloor,
    searchQuery,
    setSearchQuery,
    effectiveNow,
    isSimulated,
    getRoomStatus,
    isRoomOccupied,
    isRoomOccupiedByMe,
    openRoomDetail,
    navigate,
    unreadNotificationCount,
  } = useApp();

  const [sheetExpanded, setSheetExpanded] = useState(false);
  const [floorDropdownOpen, setFloorDropdownOpen] = useState(false);
  const [buildingDropdownOpen, setBuildingDropdownOpen] = useState(false);
  const [simPopoverOpen, setSimPopoverOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const currentBuildingMeta = useMemo(
    () => BUILDINGS.find((b) => b.id === selectedBuilding) ?? BUILDINGS[0],
    [selectedBuilding]
  );

  const floorRooms = useMemo(() => {
    return rooms
      .filter((r) => r.building === selectedBuilding && r.floor === selectedFloor)
      .sort((a, b) => a.code.localeCompare(b.code));
  }, [rooms, selectedBuilding, selectedFloor]);

  const half = Math.ceil(floorRooms.length / 2);
  const topRow = floorRooms.slice(0, half);
  const bottomRow = floorRooms.slice(half);
  const gridColsClass = half <= 2 ? 'grid-cols-2' : 'grid-cols-3';

  const nearbyAvailableRooms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const sameBuildingAvailable = rooms.filter(
      (r) =>
        r.building === selectedBuilding &&
        !isRoomOccupied(r) &&
        (!q || r.name.toLowerCase().includes(q) || r.code.toLowerCase().includes(q))
    );
    return sameBuildingAvailable.sort((a, b) => {
      const distA = Math.abs(a.floor - selectedFloor);
      const distB = Math.abs(b.floor - selectedFloor);
      if (distA !== distB) return distA - distB;
      return a.code.localeCompare(b.code);
    });
  }, [rooms, selectedBuilding, selectedFloor, searchQuery, isRoomOccupied]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate('ruang');
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-b from-[#f4f9fe] from-[52%] to-[#dfedfa]">
      {/* Header + Search */}
      <div className="px-6 pt-2 pb-4 -mt-px bg-[#356c96] shadow-[0_4px_4px_rgba(0,0,0,0.25)] shrink-0 z-10">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-medium tracking-wide text-[#fefefe]/90">
            TEMUKAN TEMPATMU
          </p>

          <button
            type="button"
            onClick={() => setSimPopoverOpen((v) => !v)}
            title="Ubah / simulasi jam jadwal UAS"
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-[10px] text-[10.5px] font-semibold border cursor-pointer transition ${
              isSimulated || simPopoverOpen
                ? 'bg-[#dfedfa] text-[#18364d] border-[#18364d]'
                : 'bg-[#fefefe]/15 hover:bg-[#fefefe]/25 text-[#fefefe] border-[#fefefe]/30'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{formatShortClock(effectiveNow)}</span>
          </button>
        </div>

        <div className="mt-0.5 flex items-center justify-between gap-2">
          <h1 className="font-display font-extrabold text-[25px] leading-[1.2] text-[#fefefe]">
            Mana ya yang kosong?
          </h1>

          <button
            type="button"
            aria-label="Buka notifikasi"
            onClick={() => setNotifOpen(true)}
            className="relative p-2 -mr-1.5 rounded-[14px] hover:bg-[#fefefe]/15 text-[#fefefe] cursor-pointer transition shrink-0"
          >
            <Bell className="w-[22px] h-[22px] stroke-[2]" />
            {unreadNotificationCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#e88082] ring-2 ring-[#356c96]" />
            )}
          </button>
        </div>

        <form onSubmit={handleSearchSubmit} className="mt-3 flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#18364d] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ketikkan nama ruang...."
              className="w-full h-[44px] pl-10 pr-3 rounded-[16px] bg-[#fefefe] border-[1.3px] border-[#18364d] text-[12px] text-[#18364d] placeholder:text-[#526b7f] focus:outline-none focus:ring-2 focus:ring-[#8fbbe3]"
            />
          </div>
          <button
            type="button"
            aria-label="Filter ruang"
            onClick={() => navigate('filter')}
            className="w-[44px] h-[44px] rounded-[15px] bg-[#dfedfa] hover:bg-[#fefefe] border-[1.3px] border-[#18364d] flex items-center justify-center shrink-0 cursor-pointer transition"
          >
            <img src={iconFilter} alt="" className="w-[21px] h-[21px]" />
          </button>
        </form>

        {simPopoverOpen && (
          <div className="mt-2.5 animate-modal-pop">
            <TimeSimulatorBar onDone={() => setSimPopoverOpen(false)} />
          </div>
        )}
      </div>

      {/* Main Content Area with Floorplan Card */}
      <div className="relative flex-1 min-h-0 px-6 pt-3 pb-14 flex flex-col">
        <div
          className="relative flex-1 min-h-0 bg-[#dfedfa] border-[1.3px] border-[#18364d] rounded-[24px] p-3.5 flex flex-col"
          onClick={() => {
            if (floorDropdownOpen) setFloorDropdownOpen(false);
            if (buildingDropdownOpen) setBuildingDropdownOpen(false);
          }}
        >
          {/* Card Top Bar: Building & Floor Selectors */}
          <div className="flex items-center justify-between gap-2 mb-2 shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setBuildingDropdownOpen((v) => !v);
                  setFloorDropdownOpen(false);
                }}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#526b7f] hover:text-[#18364d] bg-[#fefefe]/75 px-2.5 py-1 rounded-full cursor-pointer transition"
              >
                <span>Ilustrasi denah · {currentBuildingMeta.label}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {buildingDropdownOpen && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute left-0 top-8 z-30 w-48 bg-[#fefefe] border-[1.3px] border-[#18364d] rounded-[16px] p-1.5 shadow-lg animate-modal-pop"
                >
                  {BUILDINGS.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        setSelectedBuilding(b.id as BuildingId);
                        setBuildingDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-[11px] text-[12px] font-medium cursor-pointer transition ${
                        selectedBuilding === b.id
                          ? 'bg-[#8fbbe3] text-[#18364d] font-semibold'
                          : 'text-[#18364d] hover:bg-[#dfedfa]/60'
                      }`}
                    >
                      <div>{b.label}</div>
                      <div className="text-[9.5px] text-[#526b7f]">{b.subtitle}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFloorDropdownOpen((v) => !v);
                  setBuildingDropdownOpen(false);
                }}
                className="inline-flex items-center gap-1 h-[28px] px-3 rounded-[14px] bg-[#fefefe] hover:bg-[#f4f9fe] text-[11px] font-semibold text-[#18364d] shadow-xs cursor-pointer transition"
              >
                <span>Lantai {selectedFloor}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {floorDropdownOpen && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute right-0 top-8 z-30 w-32 bg-[#fefefe] border-[1.3px] border-[#18364d] rounded-[16px] p-1.5 shadow-lg max-h-56 overflow-y-auto no-scrollbar animate-modal-pop"
                >
                  {currentBuildingMeta.floors.map((fl) => (
                    <button
                      key={fl}
                      type="button"
                      onClick={() => {
                        setSelectedFloor(fl);
                        setFloorDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 rounded-[10px] text-[12px] cursor-pointer transition ${
                        selectedFloor === fl
                          ? 'bg-[#8fbbe3] text-[#18364d] font-semibold'
                          : 'text-[#18364d] hover:bg-[#dfedfa]/60'
                      }`}
                    >
                      Lantai {fl}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Schedule Date Subtitle */}
          <div className="mb-2 flex items-center justify-between text-[10px] text-[#526b7f] px-0.5 shrink-0">
            <span>Jadwal: {formatIndonesianDate(effectiveNow)}</span>
            {isSimulated && <span className="font-semibold text-[#356c96]">Mode Simulasi</span>}
          </div>

          {/* Interactive Classroom Floorplan */}
          <div className="flex-1 min-h-0 flex flex-col justify-between">
            <div className={`grid ${gridColsClass} gap-2.5 flex-1 min-h-0`}>
              {topRow.map((room) => {
                const status = getRoomStatus(room.id);
                const occupied = isRoomOccupied(room);
                const mine = isRoomOccupiedByMe(room);
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => openRoomDetail(room.id)}
                    className={`relative rounded-[11px] border-[1.3px] border-[#18364d] flex flex-col items-center justify-center px-1 transition hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${
                      occupied ? 'bg-[#e88082]' : 'bg-[#fefefe] hover:bg-[#f7fbff]'
                    } ${mine ? 'ring-2 ring-[#356c96] ring-offset-1' : ''}`}
                  >
                    <span className="font-display font-extrabold text-[15px] text-[#18364d]">
                      {room.code}
                    </span>
                    {mine ? (
                      <span className="mt-1 px-1.5 py-0.5 rounded-full bg-[#18364d] text-[#fefefe] text-[8.5px] font-semibold">
                        Aktif
                      </span>
                    ) : status.isScheduledNow ? (
                      <span className="mt-1 px-1.5 py-0.5 rounded-full bg-[#fefefe]/90 text-[#18364d] text-[8.5px] font-bold">
                        UAS
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* White Corridor Strip */}
            <div className="my-2.5 -mx-3.5 h-[14px] bg-[#fefefe] shrink-0 flex items-center justify-center">
              <span className="text-[8.5px] font-semibold tracking-[0.2em] text-[#526b7f]/70 uppercase">
                Koridor
              </span>
            </div>

            <div className={`grid ${gridColsClass} gap-2.5 flex-1 min-h-0`}>
              {bottomRow.map((room) => {
                const status = getRoomStatus(room.id);
                const occupied = isRoomOccupied(room);
                const mine = isRoomOccupiedByMe(room);
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => openRoomDetail(room.id)}
                    className={`relative rounded-[11px] border-[1.3px] border-[#18364d] flex flex-col items-center justify-center px-1 transition hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${
                      occupied ? 'bg-[#e88082]' : 'bg-[#fefefe] hover:bg-[#f7fbff]'
                    } ${mine ? 'ring-2 ring-[#356c96] ring-offset-1' : ''}`}
                  >
                    <span className="font-display font-extrabold text-[15px] text-[#18364d]">
                      {room.code}
                    </span>
                    {mine ? (
                      <span className="mt-1 px-1.5 py-0.5 rounded-full bg-[#18364d] text-[#fefefe] text-[8.5px] font-semibold">
                        Aktif
                      </span>
                    ) : status.isScheduledNow ? (
                      <span className="mt-1 px-1.5 py-0.5 rounded-full bg-[#fefefe]/90 text-[#18364d] text-[8.5px] font-bold">
                        UAS
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Legend */}
          <div className="mt-2.5 flex items-center justify-center gap-6 shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="w-[10px] h-[10px] rounded-full bg-white border border-[#18364d]" />
              <span className="text-[11px] font-medium text-[#526b7f]">Tersedia</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-[10px] h-[10px] rounded-full bg-[#e88082] border border-[#18364d]" />
              <span className="text-[11px] font-medium text-[#526b7f]">Sedang digunakan</span>
            </div>
          </div>
        </div>

        {/* Swipe-Up Bottom Sheet for Nearby Empty Rooms */}
        <div
          className={`absolute left-0 right-0 bottom-0 z-20 bg-[#fefefe] border-t-[1.3px] border-[#18364d] rounded-t-[24px] shadow-[0_-10px_28px_rgba(24,54,77,0.12)] transition-all duration-300 ease-out flex flex-col ${
            sheetExpanded ? 'h-[78%]' : 'h-[46px]'
          }`}
        >
          <button
            type="button"
            onClick={() => setSheetExpanded((v) => !v)}
            className="w-full px-5 py-2.5 flex flex-col items-center justify-center shrink-0 cursor-pointer"
          >
            <div className="w-20 h-[3px] rounded-full bg-[#dfedfa] mb-1.5" />
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#526b7f]">
              {sheetExpanded ? (
                <ChevronDown className="w-3.5 h-3.5 text-[#356c96]" />
              ) : (
                <ChevronUp className="w-3.5 h-3.5 text-[#356c96]" />
              )}
              <span>
                {sheetExpanded
                  ? 'Ketuk untuk menutup daftar kelas'
                  : '↑ Swipe Ke Atas untuk menampilkan daftar kelas'}
              </span>
            </div>
          </button>

          {sheetExpanded && (
            <div className="flex-1 min-h-0 px-6 pb-4 flex flex-col">
              <div className="flex items-center justify-between mb-2.5 shrink-0">
                <h2 className="font-display font-extrabold text-[19px] text-[#18364d]">
                  Ruang kosong terdekat
                </h2>
                <button
                  type="button"
                  onClick={() => navigate('ruang')}
                  className="text-[11px] font-semibold text-[#4b83b0] hover:underline cursor-pointer"
                >
                  Lihat semua
                </button>
              </div>
              <div className="flex-1 overflow-y-auto no-scrollbar space-y-2.5 pr-0.5">
                {nearbyAvailableRooms.length === 0 ? (
                  <p className="text-[12px] text-[#526b7f] text-center py-6">
                    Semua ruang di {currentBuildingMeta.label} sedang digunakan.
                  </p>
                ) : (
                  nearbyAvailableRooms.slice(0, 10).map((room) => {
                    const status = getRoomStatus(room.id);
                    return (
                      <RoomCard
                        key={room.id}
                        room={room}
                        subtitle={status.availabilityText}
                        onClick={() => openRoomDetail(room.id)}
                      />
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <NotificationSheet open={notifOpen} onClose={() => setNotifOpen(false)} />
    </div>
  );
}
