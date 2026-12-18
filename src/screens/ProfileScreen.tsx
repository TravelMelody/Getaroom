import { useState } from 'react';
import { ChevronRight, Settings } from 'lucide-react';
import avatar3d from '../assets/avatar-3d.png';
import iconAlert from '../assets/icon-alert.svg';
import iconHeart from '../assets/icon-heart.svg';
import iconStarUser from '../assets/icon-star-user.svg';
import { ConfirmModal } from '../components/ConfirmModal';
import { RatingModal } from '../components/RatingModal';
import { useApp } from '../context/AppContext';

export function ProfileScreen() {
  const { user, favorites, reports, appRating, setAppRating, navigate, logout } = useApp();
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [ratingModalOpen, setRatingModalOpen] = useState(false);

  const displayName = user?.displayName ?? 'Raka James';
  const email = user?.email ?? 'rakajames@students.unnes.ac.id';

  const menuItems = [
    {
      label: 'Pengaturan',
      icon: <Settings className="w-[21px] h-[21px] text-[#18364d] stroke-[2]" />,
      onClick: () => navigate('pengaturan'),
      badge: null as string | null,
    },
    {
      label: 'Ruang favorit',
      icon: <img src={iconHeart} alt="" className="w-[22px] h-[22px]" />,
      onClick: () => navigate('favorit'),
      badge: favorites.length > 0 ? `${favorites.length}` : null,
    },
    {
      label: 'Laporkan masalah aplikasi',
      icon: <img src={iconAlert} alt="" className="w-[22px] h-[22px]" />,
      onClick: () => navigate('laporan'),
      badge: reports.length > 0 ? `${reports.length}` : null,
    },
    {
      label: 'Beri nilai',
      icon: <img src={iconStarUser} alt="" className="w-[22px] h-[22px]" />,
      onClick: () => setRatingModalOpen(true),
      badge: appRating ? `${appRating} ★` : null,
    },
  ];

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-b from-[#f4f9fe] from-[52%] to-[#dfedfa]">
      {/* Fixed Header */}
      <div className="shrink-0 px-6 pt-3 pb-2.5 bg-[#f4f9fe]/95 border-b border-[#dfedfa]">
        <p className="text-[11px] font-medium tracking-wide text-[#526b7f]">PROFIL</p>
        <h1 className="font-display font-extrabold text-[26px] leading-[1.2] text-[#18364d]">
          PROFILKU!
        </h1>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 min-h-0 px-6 pt-3.5 pb-4 overflow-y-auto no-scrollbar">
        {/* Hero Card */}
        <div className="bg-[#dfedfa] border-[1.2px] border-[#18364d] rounded-[24px] px-5 py-5 flex flex-col items-center text-center">
          <div className="w-[88px] h-[88px] rounded-full overflow-hidden border-[1.5px] border-[#18364d] bg-[#8fbbe3] shrink-0">
            <img
              src={avatar3d}
              alt={displayName}
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="mt-3 font-display font-extrabold text-[25px] leading-tight text-[#18364d]">
            {displayName}
          </h2>
          <p className="mt-0.5 text-[11px] font-medium text-[#526b7f]">{email}</p>
        </div>

        {/* Menu Rows */}
        <div className="mt-5 space-y-2.5">
          {menuItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className="w-full h-[55px] px-3 rounded-[16px] bg-[#fefefe] hover:bg-[#f9fcff] border-[1.2px] border-[#18364d] flex items-center gap-3 transition active:scale-[0.99] cursor-pointer"
            >
              <div className="w-[34px] h-[34px] rounded-[12px] bg-[#dfedfa] flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <span className="flex-1 text-left text-[12.5px] font-semibold text-[#18364d]">
                {item.label}
              </span>
              {item.badge && (
                <span className="px-2 py-0.5 rounded-full bg-[#dfedfa] text-[#18364d] text-[10.5px] font-bold">
                  {item.badge}
                </span>
              )}
              <ChevronRight className="w-4 h-4 text-[#18364d] shrink-0" />
            </button>
          ))}
        </div>

        {/* Logout Pill */}
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setLogoutModalOpen(true)}
            className="w-[171px] h-[34px] rounded-[10px] bg-[#e85c5c]/85 hover:bg-[#e85c5c] text-[#fefefe] font-semibold text-[12px] transition active:scale-95 cursor-pointer shadow-xs"
          >
            Log out
          </button>
        </div>
      </div>

      <ConfirmModal
        open={logoutModalOpen}
        title="Apakah anda yakin untuk log out?"
        confirmLabel="Yakin"
        cancelLabel="Batal"
        showLogoutIcon
        onConfirm={() => {
          setLogoutModalOpen(false);
          logout();
        }}
        onCancel={() => setLogoutModalOpen(false)}
      />

      <RatingModal
        open={ratingModalOpen}
        initialRating={appRating}
        onSubmit={(stars) => {
          setAppRating(stars);
          setRatingModalOpen(false);
        }}
        onClose={() => setRatingModalOpen(false)}
      />
    </div>
  );
}
