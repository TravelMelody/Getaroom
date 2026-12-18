import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

type SubView = 'main' | 'privacy' | 'about';

export function SettingsScreen() {
  const { notificationsEnabled, toggleNotifications, goBack } = useApp();
  const [subView, setSubView] = useState<SubView>('main');

  const handleBack = () => {
    if (subView !== 'main') {
      setSubView('main');
    } else {
      goBack();
    }
  };

  const title =
    subView === 'privacy'
      ? 'Privasi'
      : subView === 'about'
        ? 'Tentang Aplikasi'
        : 'Pengaturan';

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-b from-[#f4f9fe] from-[52%] to-[#dfedfa]">
      {/* Fixed Header */}
      <div className="shrink-0 px-6 pt-3 pb-2.5 bg-[#f4f9fe]/95 border-b border-[#dfedfa]">
        <button
          type="button"
          onClick={handleBack}
          className="self-start text-[11px] font-medium text-[#526b7f] hover:text-[#18364d] cursor-pointer"
        >
          ‹ &nbsp;KEMBALI
        </button>

        <h1 className="mt-1 font-display font-extrabold text-[26px] leading-[1.2] text-[#18364d]">
          {title}
        </h1>
        {subView === 'main' && (
          <p className="mt-0.5 text-[12px] text-[#526b7f]">Atur ini sesuai keinginanmu</p>
        )}
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 min-h-0 px-6 pt-3.5 pb-5 overflow-y-auto no-scrollbar">
        {subView === 'main' && (
          <div className="space-y-3.5">
            {/* Notification Toggle */}
            <div className="h-[65px] px-4 rounded-[17px] bg-[#fefefe] border-[1.2px] border-[#18364d] flex items-center justify-between">
              <div>
                <p className="text-[14px] font-semibold text-[#18364d]">Notifikasi</p>
                <p className="text-[11px] text-[#526b7f]">
                  {notificationsEnabled ? 'Update ketersediaan aktif' : 'Notifikasi dimatikan'}
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={notificationsEnabled}
                aria-label="Toggle notifikasi"
                onClick={toggleNotifications}
                className={`relative w-[50px] h-[27px] rounded-full transition-colors cursor-pointer ${
                  notificationsEnabled ? 'bg-[#4b83b0]' : 'bg-[#cbd5e1]'
                }`}
              >
                <span
                  className={`absolute top-[3.5px] w-[20px] h-[20px] rounded-full bg-[#fefefe] border-[1.2px] border-[#18364d] transition-transform ${
                    notificationsEnabled ? 'left-[26px]' : 'left-[4px]'
                  }`}
                />
              </button>
            </div>

            {/* Privacy */}
            <button
              type="button"
              onClick={() => setSubView('privacy')}
              className="w-full h-[65px] px-4 rounded-[17px] bg-[#fefefe] hover:bg-[#f9fcff] border-[1.2px] border-[#18364d] flex items-center justify-between cursor-pointer transition"
            >
              <span className="text-[14px] font-semibold text-[#18364d]">Privasi</span>
              <ChevronRight className="w-4 h-4 text-[#526b7f]" />
            </button>

            {/* About */}
            <button
              type="button"
              onClick={() => setSubView('about')}
              className="w-full h-[65px] px-4 rounded-[17px] bg-[#fefefe] hover:bg-[#f9fcff] border-[1.2px] border-[#18364d] flex items-center justify-between cursor-pointer transition"
            >
              <span className="text-[14px] font-semibold text-[#18364d]">
                Tentang aplikasi
              </span>
              <ChevronRight className="w-4 h-4 text-[#526b7f]" />
            </button>
          </div>
        )}

        {subView === 'privacy' && (
          <div className="bg-[#fefefe] border-[1.2px] border-[#18364d] rounded-[17px] p-4 text-[13.5px] leading-[1.65] text-[#526b7f] space-y-3.5">
            <p>
              Privasi pengguna merupakan bagian penting dari penggunaan Getaroom. Halaman ini
              menjelaskan penggunaan informasi yang berkaitan dengan akun dan aktivitas pengguna
              saat mengakses layanan pencarian ruang di lingkungan kampus.
            </p>
            <p>
              Informasi akun digunakan untuk mengenali pengguna saat masuk ke aplikasi. Data
              aktivitas, seperti check-in, ruang favorit, riwayat penggunaan, dan laporan
              kendala, digunakan untuk menjalankan fitur terkait serta membantu pengelolaan ruang.
            </p>
            <p>
              Untuk menjaga privasi, jangan membagikan kata sandi atau kode verifikasi kepada
              siapa pun. Saat mengirim laporan, sertakan hanya informasi yang relevan dan hindari
              mencantumkan data pribadi yang sensitif, baik milik sendiri maupun orang lain.
              Selalu keluar dari akun setelah menggunakan perangkat bersama.
            </p>
          </div>
        )}

        {subView === 'about' && (
          <div className="bg-[#fefefe] border-[1.2px] border-[#18364d] rounded-[17px] p-4 text-[13.5px] leading-[1.65] text-[#526b7f] space-y-3.5">
            <p>
              Getaroom adalah aplikasi pencarian ruang yang membantu pengguna menemukan dan
              memanfaatkan ruang kosong di lingkungan kampus dengan lebih mudah. Melalui satu
              aplikasi, pengguna dapat melihat ketersediaan ruang tanpa harus berkeliling dari
              satu lantai ke lantai lainnya.
            </p>
            <p>
              Getaroom menyediakan informasi ruang berdasarkan gedung dan lantai, fitur
              pencarian serta filter ruang, dan check-in untuk menandai penggunaan ruang.
              Pengguna juga dapat menyimpan ruang favorit, melihat riwayat check-in, serta
              melaporkan kendala pada ruang yang digunakan.
            </p>
            <p>
              Getaroom hadir untuk membuat pencarian ruang menjadi lebih praktis dan penggunaan
              ruang lebih tertib, sehingga pengguna dapat lebih fokus pada kegiatan belajar,
              berdiskusi, dan berkolaborasi.
            </p>
            <div className="rounded-[12px] bg-[#dfedfa]/65 border border-[#8fbbe3] px-3 py-2.5 text-[11.5px] leading-[1.45] text-[#18364d]">
              <span className="font-semibold">Catatan:</span> Hanya prototype untuk keperluan tugas
              perkuliahan. Data yang digunakan mungkin sudah tidak relevan.
            </div>
            <div className="pt-2 border-t border-[#dfedfa] flex items-center justify-between text-[11px] font-semibold text-[#18364d]">
              <span>Versi 1.0.0</span>
              <span className="text-[#4b83b0]">@kelompok 11 · UNNES</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
