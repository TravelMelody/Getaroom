import { Monitor, Search } from 'lucide-react';
import iconFilter from '../assets/icon-filter.svg';
import iconPlug from '../assets/icon-plug.svg';
import iconSnowflake from '../assets/icon-snowflake.svg';
import { useApp } from '../context/AppContext';
import { BUILDINGS, FLOORS } from '../data/mockRooms';
import type { Facility } from '../types';

export function FilterScreen() {
  const {
    searchQuery,
    setSearchQuery,
    filters,
    toggleBuildingFilter,
    toggleFloorFilter,
    toggleFacilityFilter,
    clearFilters,
    navigate,
    goBack,
  } = useApp();

  const facilityItems: { id: Facility; label: string; icon: 'ac' | 'tv' | 'plug' }[] = [
    { id: 'AC', label: 'AC', icon: 'ac' },
    { id: 'TV', label: 'TV', icon: 'tv' },
    { id: 'Stopkontak', label: 'Stopkontak', icon: 'plug' },
  ];

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-b from-[#f4f9fe] from-[52%] to-[#dfedfa]">
      {/* Fixed Header + Search */}
      <div className="shrink-0 px-6 pt-3 pb-3 bg-[#f4f9fe]/95 border-b border-[#dfedfa]">
        <p className="text-[11px] font-medium tracking-wide text-[#526b7f]">
          SESUAIKAN PENCARIANMU
        </p>
        <h1 className="font-display font-extrabold text-[26px] leading-[1.2] text-[#18364d]">
          Cari yang paling pas
        </h1>

        <div className="mt-3.5 flex items-center gap-2">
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
            aria-label="Kembali ke daftar ruang"
            onClick={goBack}
            className="w-[44px] h-[44px] rounded-[15px] bg-[#dfedfa] border-[1.3px] border-[#18364d] flex items-center justify-center shrink-0 cursor-pointer"
          >
            <img src={iconFilter} alt="" className="w-[21px] h-[21px]" />
          </button>
        </div>
      </div>

      {/* Scrollable Filter Controls */}
      <div className="flex-1 min-h-0 px-6 pt-3 pb-5 overflow-y-auto no-scrollbar">
        {/* Lantai */}
        <div>
          <h2 className="font-display font-extrabold text-[18px] text-[#18364d] mb-2.5">
            Lantai
          </h2>
          <div className="grid grid-cols-4 gap-2.5">
            {FLOORS.map((floor) => {
              const active = filters.floors.includes(floor);
              return (
                <button
                  key={floor}
                  type="button"
                  onClick={() => toggleFloorFilter(floor)}
                  className={`h-[32px] rounded-[12px] text-[11px] font-medium transition cursor-pointer ${
                    active
                      ? 'bg-[#8fbbe3] text-[#18364d] font-semibold shadow-xs'
                      : 'bg-[#fefefe] text-[#18364d] hover:bg-[#dfedfa]/60'
                  }`}
                >
                  Lantai {floor}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fasilitas */}
        <div className="mt-6">
          <h2 className="font-display font-extrabold text-[18px] text-[#18364d] mb-2.5">
            Fasilitas
          </h2>
          <div className="grid grid-cols-3 gap-2.5">
            {facilityItems.map((item) => {
              const active = filters.facilities.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleFacilityFilter(item.id)}
                  className={`h-[34px] px-2.5 rounded-[12px] flex items-center justify-center gap-1.5 text-[11px] font-medium transition cursor-pointer ${
                    active
                      ? 'bg-[#8fbbe3] text-[#18364d] font-semibold shadow-xs'
                      : 'bg-[#fefefe] text-[#18364d] hover:bg-[#dfedfa]/60'
                  }`}
                >
                  {item.icon === 'ac' && (
                    <img src={iconSnowflake} alt="" className="w-[18px] h-[18px]" />
                  )}
                  {item.icon === 'tv' && (
                    <Monitor className="w-[17px] h-[17px] text-[#18364d] stroke-[2]" />
                  )}
                  {item.icon === 'plug' && (
                    <img src={iconPlug} alt="" className="w-[18px] h-[18px]" />
                  )}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Gedung */}
        <div className="mt-6">
          <h2 className="font-display font-extrabold text-[18px] text-[#18364d] mb-2.5">
            Gedung
          </h2>
          <div className="grid grid-cols-4 gap-2.5">
            {BUILDINGS.map((b) => {
              const active = filters.buildings.includes(b.id);
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => toggleBuildingFilter(b.id)}
                  className={`h-[32px] rounded-[12px] text-[11px] font-medium transition cursor-pointer ${
                    active
                      ? 'bg-[#8fbbe3] text-[#18364d] font-semibold shadow-xs'
                      : 'bg-[#fefefe] text-[#18364d] hover:bg-[#dfedfa]/60'
                  }`}
                >
                  {b.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Apply & Reset */}
        <button
          type="button"
          onClick={() => navigate('ruang')}
          className="mt-8 w-full h-[50px] rounded-[18px] bg-[#356c96] hover:bg-[#2c5c80] border-[1.2px] border-[#18364d] shadow-[0_3px_0_0_#17364d] active:translate-y-[2px] text-[#fefefe] font-semibold text-[14px] transition cursor-pointer"
        >
          Terapkan
        </button>

        <button
          type="button"
          onClick={clearFilters}
          className="mt-3.5 w-full text-center text-[12px] font-semibold text-[#4b83b0] hover:underline cursor-pointer"
        >
          Hapus Filter
        </button>
      </div>

    </div>
  );
}
