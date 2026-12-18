import { Heart } from 'lucide-react';
import { RoomCard } from '../components/RoomCard';
import { useApp } from '../context/AppContext';

export function FavoritesScreen() {
  const { rooms, favorites, toggleFavorite, openRoomDetail, goBack, navigate } = useApp();

  const favoriteRooms = rooms.filter((r) => favorites.includes(r.id));

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-b from-[#f4f9fe] from-[52%] to-[#dfedfa]">
      {/* Fixed Header */}
      <div className="shrink-0 px-6 pt-3 pb-2.5 bg-[#f4f9fe]/95 border-b border-[#dfedfa]">
        <button
          type="button"
          onClick={goBack}
          className="self-start text-[11px] font-medium text-[#526b7f] hover:text-[#18364d] cursor-pointer"
        >
          ‹ &nbsp;KEMBALI
        </button>

        <h1 className="mt-1 font-display font-extrabold text-[26px] leading-[1.2] text-[#18364d]">
          Ruang favorit
        </h1>
        <p className="mt-0.5 text-[13px] text-[#526b7f]">Sudut-sudut yang bikin betah.</p>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 min-h-0 px-6 pt-3 pb-4 overflow-y-auto no-scrollbar">
        <div className="space-y-2.5">
          {favoriteRooms.length === 0 ? (
            <div className="mt-8 bg-[#fefefe] border-[1.2px] border-[#18364d] rounded-[22px] p-6 text-center">
              <Heart className="w-9 h-9 mx-auto text-[#8fbbe3] mb-2" />
              <p className="font-display font-extrabold text-[18px] text-[#18364d]">
                Belum ada ruang favorit
              </p>
              <p className="mt-1 text-[12px] text-[#526b7f]">
                Ketuk ikon hati pada detail ruangan untuk menyimpannya di sini.
              </p>
              <button
                type="button"
                onClick={() => navigate('ruang')}
                className="mt-4 px-5 py-2.5 rounded-[14px] bg-[#356c96] text-[#fefefe] text-[12px] font-semibold border border-[#18364d] shadow-[0_3px_0_0_#17364d] cursor-pointer"
              >
                Jelajahi Ruang
              </button>
            </div>
          ) : (
            favoriteRooms.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                subtitle="Lihat detail ruang"
                actionType="heart"
                isFavorite
                onActionClick={() => toggleFavorite(room.id)}
                onClick={() => openRoomDetail(room.id)}
              />
            ))
          )}
        </div>
      </div>

    </div>
  );
}
