import iconHome from '../assets/icon-home.svg';
import iconRooms from '../assets/icon-rooms.svg';
import iconHistory from '../assets/icon-history.svg';
import iconProfile from '../assets/icon-profile.svg';
import { useApp } from '../context/AppContext';
import type { RouteName, TabName } from '../types';

const NAV_ITEMS: { id: TabName; label: string; route: RouteName; icon: string }[] = [
  { id: 'beranda', label: 'Beranda', route: 'beranda', icon: iconHome },
  { id: 'ruang', label: 'Ruang', route: 'ruang', icon: iconRooms },
  { id: 'riwayat', label: 'Riwayat', route: 'riwayat', icon: iconHistory },
  { id: 'profil', label: 'Profil', route: 'profil', icon: iconProfile },
];

export function BottomNav() {
  const { activeTab, navigate, activeCheckIn } = useApp();
  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === activeTab)
  );

  return (
    <nav
      aria-label="Navigasi utama"
      className="relative z-20 shrink-0 bg-[#fefefe] border-t-[1.2px] border-[#18364d] rounded-t-[24px] px-4 pt-2 pb-2.5"
    >
      <div className="relative grid grid-cols-4 items-center">
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${activeIndex * 100}%, 0, 0)`,
            transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="pointer-events-none absolute top-0 bottom-0 left-0 w-1/4 px-0.5"
        >
          <div className="w-full h-full rounded-[17px] bg-[#dfedfa]" />
        </div>

        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          const showDot = item.id === 'riwayat' && Boolean(activeCheckIn);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.route, { resetStack: true })}
              className={`relative z-10 flex flex-col items-center justify-center py-1.5 rounded-[17px] transition-colors cursor-pointer ${
                isActive ? '' : 'hover:bg-[#f4f9fe]/60'
              }`}
            >
              <div className="relative">
                <img src={item.icon} alt="" className="w-[22px] h-[22px]" />
                {showDot && (
                  <span className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-[#356c96] ring-2 ring-[#fefefe]" />
                )}
              </div>
              <span
                className={`mt-1 text-[10px] leading-[1.3] text-[#18364d] ${
                  isActive ? 'font-semibold' : 'font-normal'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Home Indicator Bar */}
      <div className="mt-2 mx-auto w-[123px] h-[4px] rounded-[2px] bg-[#18364d]" />
    </nav>
  );
}
