import { useMemo, useState } from 'react';
import { Bell, Search, X } from 'lucide-react';
import iconFilter from '../assets/icon-filter.svg';
import { NotificationSheet } from '../components/NotificationSheet';
import { RoomCard } from '../components/RoomCard';
import { useApp } from '../context/AppContext';
import { BUILDINGS, FLOORS } from '../data/mockRooms';

export function RoomListScreen() {
  const {
    rooms,
    searchQuery,
    setSearchQuery,
    filters,
    setFilters,
    clearFilters,
    getRoomStatus,
    isRoomOccupied,
    isRoomOccupiedByMe,
    openRoomDetail,
    navigate,
    unreadNotificationCount,
  } = useApp();

  const [notifOpen, setNotifOpen] = useState(false);

  const activeFilterCount =
    filters.buildings.length +
    filters.floors.length +
    filters.facilities.length +
    (filters.onlyAvailable ? 1 : 0);

  const filteredRooms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rooms.filter((room) => {
      if (q) {
        const matchesText =
          room.name.toLowerCase().includes(q) ||
          room.code.toLowerCase().includes(q) ||
          room.building.toLowerCase().includes(q);
        if (!matchesText) return false;
      }
      if (filters.buildings.length > 0 && !filters.buildings.includes(room.building)) {
        return false;
      }
      if (filters.floors.length > 0 && !filters.floors.includes(room.floor)) {
        return false;
      }
      if (
        filters.facilities.length > 0 &&
        !filters.facilities.every((f) => room.facilities.includes(f))
      ) {
        return false;
      }
      if (filters.onlyAvailable && isRoomOccupied(room)) {
        return false;
      }
      return true;
    });
  }, [rooms, searchQuery, filters, isRoomOccupied]);

  const cycleBuildingQuickFilter = () => {
    if (filters.buildings.length === 0) {
      setFilters({ ...filters, buildings: ['D.1'] });
    } else if (filters.buildings.length === 1) {
      const idx = BUILDINGS.findIndex((b) => b.id === filters.buildings[0]);
      if (idx === BUILDINGS.length - 1) {
        setFilters({ ...filters, buildings: [] });
      } else {
        setFilters({ ...filters, buildings: [BUILDINGS[idx + 1].id] });
      }
    } else {
      setFilters({ ...filters, buildings: [] });
    }
  };

  const cycleFloorQuickFilter = () => {
    if (filters.floors.length === 0) {
      setFilters({ ...filters, floors: [6] });
    } else if (filters.floors.length === 1) {
      const current = filters.floors[0];
      const idx = FLOORS.indexOf(current);
      if (idx === FLOORS.length - 1) {
        setFilters({ ...filters, floors: [] });
      } else {
        setFilters({ ...filters, floors: [FLOORS[idx + 1]] });
      }
    } else {
      setFilters({ ...filters, floors: [] });
    }
  };

  const isAllRooms =
    filters.buildings.length === 0 &&
    filters.floors.length === 0 &&
    filters.facilities.length === 0 &&
    !filters.onlyAvailable;

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-b from-[#f4f9fe] from-[52%] to-[#dfedfa]">
      {/* Header + Search */}
      <div className="px-6 pt-2 pb-4 -mt-px bg-[#356c96] shadow-[0_4px_4px_rgba(0,0,0,0.25)] shrink-0 z-10">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] font-medium tracking-wide text-[#fefefe]/90">
              RUANG KELAS YANG SEDANG KOSONG
            </p>
            <h1 className="font-display font-extrabold text-[25px] leading-[1.2] text-[#fefefe]">
              Yuk dipilih dipilih
            </h1>
          </div>
          <button
            type="button"
            aria-label="Buka notifikasi"
            onClick={() => setNotifOpen(true)}
            className="relative mt-1 p-2 rounded-[14px] hover:bg-[#fefefe]/15 text-[#fefefe] cursor-pointer transition"
          >
            <Bell className="w-[22px] h-[22px] stroke-[2]" />
            {unreadNotificationCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#e88082] ring-2 ring-[#356c96]" />
            )}
          </button>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#18364d] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ketikkan nama ruang...."
              className="w-full h-[44px] pl-10 pr-8 rounded-[16px] bg-[#fefefe] border-[1.3px] border-[#18364d] text-[12px] text-[#18364d] placeholder:text-[#526b7f] focus:outline-none focus:ring-2 focus:ring-[#8fbbe3]"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Hapus pencarian"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#526b7f] hover:text-[#18364d] p-0.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <button
            type="button"
            aria-label="Buka halaman filter"
            onClick={() => navigate('filter')}
            className={`relative w-[44px] h-[44px] rounded-[15px] border-[1.3px] border-[#18364d] flex items-center justify-center shrink-0 cursor-pointer transition ${
              activeFilterCount > 0 ? 'bg-[#8fbbe3]' : 'bg-[#dfedfa] hover:bg-[#fefefe]'
            }`}
          >
            <img src={iconFilter} alt="" className="w-[21px] h-[21px]" />
            {activeFilterCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#18364d] text-[#fefefe] text-[10px] font-bold flex items-center justify-center border border-[#fefefe]">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Quick Filter Chips */}
      <div className="px-6 pt-3 pb-2 flex items-center flex-wrap gap-1.5 shrink-0">
        <button
          type="button"
          onClick={clearFilters}
          className={`h-[29px] px-3.5 rounded-[14px] text-[11px] font-medium shrink-0 transition cursor-pointer ${
            isAllRooms
              ? 'bg-[#8fbbe3] text-[#18364d] font-semibold'
              : 'bg-[#fefefe] text-[#18364d] border border-[#18364d]/25 hover:bg-[#dfedfa]'
          }`}
        >
          Semua ruang
        </button>

        <button
          type="button"
          onClick={cycleBuildingQuickFilter}
          className={`h-[29px] px-3.5 rounded-[14px] text-[11px] font-medium shrink-0 transition cursor-pointer ${
            filters.buildings.length > 0
              ? 'bg-[#8fbbe3] text-[#18364d] font-semibold'
              : 'bg-[#fefefe] text-[#18364d] border border-[#18364d]/25 hover:bg-[#dfedfa]'
          }`}
        >
          {filters.buildings.length > 0
            ? `Gedung ${filters.buildings.join(', ')}`
            : 'Semua Gedung'}
        </button>

        <button
          type="button"
          onClick={cycleFloorQuickFilter}
          className={`h-[29px] px-3.5 rounded-[14px] text-[11px] font-medium shrink-0 transition cursor-pointer ${
            filters.floors.length > 0
              ? 'bg-[#8fbbe3] text-[#18364d] font-semibold'
              : 'bg-[#fefefe] text-[#18364d] border border-[#18364d]/25 hover:bg-[#dfedfa]'
          }`}
        >
          {filters.floors.length > 0
            ? `Lantai ${filters.floors.join(', ')}`
            : 'Semua Lantai'}
        </button>

        <button
          type="button"
          onClick={() => setFilters({ ...filters, onlyAvailable: !filters.onlyAvailable })}
          className={`h-[29px] px-3.5 rounded-[14px] text-[11px] font-medium shrink-0 transition cursor-pointer ${
            filters.onlyAvailable
              ? 'bg-[#8fbbe3] text-[#18364d] font-semibold'
              : 'bg-[#fefefe] text-[#18364d] border border-[#18364d]/25 hover:bg-[#dfedfa]'
          }`}
        >
          Tersedia saja
        </button>
      </div>

      {/* Results count */}
      <div className="px-6 pb-1.5 flex items-center justify-between shrink-0">
        <span className="text-[11px] text-[#526b7f]">
          Menampilkan <strong className="text-[#18364d]">{filteredRooms.length}</strong> ruang
        </span>
        {(activeFilterCount > 0 || searchQuery) && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-[11px] font-semibold text-[#4b83b0] hover:underline cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>

      {/* Scrollable Room Cards */}
      <div className="flex-1 min-h-0 px-6 pb-4 overflow-y-auto no-scrollbar space-y-2.5">
        {filteredRooms.length === 0 ? (
          <div className="mt-8 bg-[#fefefe] border-[1.2px] border-[#18364d] rounded-[22px] p-6 text-center">
            <p className="font-display font-extrabold text-[18px] text-[#18364d]">
              Ruang tidak ditemukan
            </p>
            <p className="mt-1 text-[12px] text-[#526b7f]">
              Coba ubah kata kunci atau reset filter pencarianmu.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 px-5 py-2.5 rounded-[14px] bg-[#356c96] text-[#fefefe] text-[12px] font-semibold border border-[#18364d] shadow-[0_3px_0_0_#17364d] cursor-pointer"
            >
              Hapus Filter
            </button>
          </div>
        ) : (
          filteredRooms.slice(0, 60).map((room) => {
            const status = getRoomStatus(room.id);
            const occupied = isRoomOccupied(room);
            const mine = isRoomOccupiedByMe(room);
            const activeExam = status.activeSchedules[0];

            return (
              <RoomCard
                key={room.id}
                room={room}
                subtitle={
                  mine
                    ? 'Sedang kamu gunakan'
                    : activeExam
                      ? `UAS: ${activeExam.mataKuliah} (${activeExam.startTime}-${activeExam.endTime})`
                      : status.availabilityText
                }
                badgeText={mine ? 'Aktif' : occupied ? 'UAS' : 'Tersedia'}
                badgeTone={mine ? 'mine' : occupied ? 'occupied' : 'available'}
                onClick={() => openRoomDetail(room.id)}
              />
            );
          })
        )}
      </div>

      <NotificationSheet open={notifOpen} onClose={() => setNotifOpen(false)} />
    </div>
  );
}
