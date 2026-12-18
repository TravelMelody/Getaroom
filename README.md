# Getaroom — Cari Ruang Kosong Kampus

**Getaroom** adalah prototype aplikasi web *mobile-first* untuk membantu mahasiswa menemukan ruang kelas kosong di lingkungan kampus (FMIPA UNNES), memantau jadwal ujian/kelas secara *real-time*, melakukan check-in ruangan, dan mengelola ruang favorit.

---

## Preview Tampilan

| Splash | Onboarding | Beranda & Denah |
| :---: | :---: | :---: |
| ![Splash](screenshots/01_splash.png) | ![Onboarding](screenshots/02_onboarding_1.png) | ![Beranda](screenshots/08_beranda.png) |

| Daftar Ruang | Detail & Check-in | Riwayat Check-in |
| :---: | :---: | :---: |
| ![Daftar Ruang](screenshots/11_daftar_ruang.png) | ![Detail Ruang](screenshots/13_detail_ruang_tersedia.png) | ![Riwayat](screenshots/15_riwayat.png) |

---

## Fitur Utama

- **Splash & 3-Slide Onboarding Interaktif**: Animasi pintu 3D dengan maskot kucing serta alur onboarding (*swipe* & tombol navigasi) dengan status tersimpan di `localStorage`.
- **Ilustrasi Denah Interaktif & Bottom Sheet**: Pantau ketersediaan ruang per gedung dan lantai, lengkap dengan *swipe-up bottom sheet* untuk daftar ruang kosong terdekat.
- **Integrasi Jadwal Real-Time (133 Entri UAS)**: Status **66 ruangan** di **4 gedung** (`D.1`, `D.2`, `DC`, `B11`) diperbarui otomatis berdasarkan tanggal dan jam aktif, lengkap dengan simulator jam pada pojok kanan atas **Beranda**.
- **Peringatan Jadwal Cerdas**:
  - Dialog konfirmasi sebelum check-in jika ruangan akan dipakai dalam **≤ 5 menit**.
  - Pop-up pengingat dan notifikasi saat check-in aktif ketika kelas berikutnya tinggal 5 menit atau sudah dimulai, **tanpa mengakhiri check-in secara otomatis**.
- **Pencarian, Filter, Favorit, Riwayat & Laporan**: Filter berdasarkan gedung, lantai, dan fasilitas (`AC`, `TV`, `Stopkontak`), simpan ruang favorit, lihat riwayat penggunaan, kirim laporan kendala dengan unggah gambar, dan simpan seluruh state secara lokal (`localStorage`).

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4**
- **Lucide React**

---

## Cara Menjalankan Secara Lokal

**Prasyarat:** [Node.js](https://nodejs.org) versi LTS.

```bash
# 1. Install dependensi
npm install

# 2. Jalankan server pengembangan
npm run dev
```

*(Untuk Windows PowerShell, jika terkena aturan Execution Policy, gunakan `npm.cmd install` dan `npm.cmd run dev`.)*

Buka **`http://localhost:5173/`** di browser.

### Build Produksi

```bash
npm run build
```

---

## Tips Pengujian

- **Simulasi Jadwal UAS:** Ketuk ikon jam di pojok kanan atas halaman **Beranda** lalu pilih tanggal (`2026-12-07` – `2026-12-18`) dan preset jam (misal `07:55` untuk menguji peringatan 5 menit sebelum kelas dimulai, atau `08:30` saat UAS berlangsung).
- **Reset Data Awal:** Hapus key `getaroom_app_state_v1` pada DevTools (`Application → Local Storage`) atau buka lewat jendela *Incognito/Private* untuk mengulang dari Onboarding & Login.
