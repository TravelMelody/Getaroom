import type { RoomScheduleStatus, ScheduleEntry } from '../types';

export const UAS_DATES: { date: string; label: string; shortLabel: string }[] = [
  { date: '2026-12-07', label: 'Senin, 7 Des 2026', shortLabel: 'Sen 07 Des' },
  { date: '2026-12-08', label: 'Selasa, 8 Des 2026', shortLabel: 'Sel 08 Des' },
  { date: '2026-12-09', label: 'Rabu, 9 Des 2026', shortLabel: 'Rab 09 Des' },
  { date: '2026-12-10', label: 'Kamis, 10 Des 2026', shortLabel: 'Kam 10 Des' },
  { date: '2026-12-11', label: 'Jumat, 11 Des 2026', shortLabel: 'Jum 11 Des' },
  { date: '2026-12-14', label: 'Senin, 14 Des 2026', shortLabel: 'Sen 14 Des' },
  { date: '2026-12-15', label: 'Selasa, 15 Des 2026', shortLabel: 'Sel 15 Des' },
  { date: '2026-12-16', label: 'Rabu, 16 Des 2026', shortLabel: 'Rab 16 Des' },
  { date: '2026-12-17', label: 'Kamis, 17 Des 2026', shortLabel: 'Kam 17 Des' },
  { date: '2026-12-18', label: 'Jumat, 18 Des 2026', shortLabel: 'Jum 18 Des' },
];

type RawTuple = [
  no: number,
  date: string,
  startTime: string,
  endTime: string,
  kodeJadwal: string,
  mataKuliah: string,
  rombel: string,
  pengawas: string,
  prodi: string,
  sks: string,
  roomId: string,
];

const RAW_SCHEDULES: RawTuple[] = [
  // Page 1 (No. 1 - 26)
  [1, '2026-12-07', '08:00', '10:00', '#2026102741', 'Analisis Proses Bisnis', 'SI Reguler 2024 Rombel 1', 'Shona Chayy Bilqisth, S.Kom., M.Cs.', 'SI', '2', 'D.1-806'],
  [2, '2026-12-07', '08:00', '10:00', '#2026101611', 'Sistem Pendukung Keputusan', 'SI Reguler 2025 Rombel 1', 'Yahya Nur Ifriza, S.Pd., M.Kom.', 'SI', '3', 'D.1-802'],
  [3, '2026-12-07', '08:00', '10:00', '#2026108453', 'Matematika Dasar', 'SI Reguler 2026 Rombel 3', 'Ridho Adi Negoro, S.Pd., M.Pd.', 'SI', '3', 'D.1-606'],
  [4, '2026-12-07', '08:00', '10:00', '#2026102353', 'Grafika Komputer', 'TI Regular 2024 Rombel 3', 'Abas Setiawan, S.Kom., M.Cs.', 'TI', '2(1)', 'DC-3A'],
  [5, '2026-12-07', '08:00', '10:00', '#2026103893', 'Sistem Basis Data', 'TI Regular 2025 Rombel 4', 'M. Faris Al Hakim, S.Pd., M.Cs.', 'TI', '2(1)', 'D.1-327'],
  [6, '2026-12-07', '08:00', '10:00', '#2026107156', 'Fisika', 'TI Regular 2026 Rombel 3', 'Dr. Suharto Linuwih, M.Si.', 'TI', '3', 'D.1-604'],
  [7, '2026-12-07', '10:00', '12:00', '#2026101612', 'Sistem Pendukung Keputusan', 'SI Reguler 2025 Rombel 2', 'Yahya Nur Ifriza, S.Pd., M.Kom.', 'SI', '3', 'D.1-802'],
  [8, '2026-12-07', '10:00', '12:00', '#2026102443', 'Matematika Diskrit', 'TI Regular 2025 Rombel 2', 'Subhan, S.Pd., M.Pd., M.Kom.', 'TI', '3', 'D.1-323'],
  [9, '2026-12-07', '10:00', '12:00', '#2026102436', 'Matematika Diskrit', 'TI Regular 2025 Rombel 3', 'Subhan, S.Pd., M.Pd., M.Kom.', 'TI', '3', 'D.1-304'],
  [10, '2026-12-07', '10:00', '12:00', '#2026102453', 'Matematika Diskrit', 'TI Regular 2025 Rombel 4', 'Subhan, S.Pd., M.Pd., M.Kom.', 'TI', '3', 'D.1-327'],
  [11, '2026-12-07', '10:00', '12:00', '#2026103897', 'Bahasa Inggris Informatika', 'TI Regular 2026 Rombel 1', 'M. Faris Al Hakim, S.Pd., M.Cs.', 'TI', '3', 'D.1-604'],
  [12, '2026-12-07', '10:00', '12:00', '#2026107135', 'Fisika', 'TI Regular 2026 Rombel 2', 'Dr. Drs. M. Aryono Adhi, M.Si.', 'TI', '3', 'D.2-314'],
  [13, '2026-12-07', '10:00', '12:00', '#2026101683', 'Dasar Pemrograman', 'TI Regular 2026 Rombel 4', 'Anggyi Trisnawan Putra, S.Si., M.Si.', 'TI', '1(1)', 'DC-3B'],
  [14, '2026-12-07', '13:00', '15:00', '#2026102743', 'Keterampilan Interpersonal', 'SI Reguler 2024 Rombel 1', 'Shona Chayy Bilqisth, S.Kom., M.Cs.', 'SI', '2', 'D.1-806'],
  [15, '2026-12-07', '13:00', '15:00', '#2026101618', 'Jaringan Komputer', 'SI Reguler 2025 Rombel 2', 'Subhan, S.Pd., M.Pd., M.Kom.', 'SI', '2(1)', 'D.2-110'],
  [16, '2026-12-07', '13:00', '15:00', '#2026101613', 'Komputasi Awan', 'TI Regular 2023 Rombel 1', 'Yahya Nur Ifriza, S.Pd., M.Kom.', 'TI', '3', 'D.1-802'],
  [17, '2026-12-07', '13:00', '15:00', '#2026109084', 'Sosio-informatika dan Profesionalisme', 'TI Regular 2025 Rombel 1', 'Alya Aulia Nurdin, S.Kom., M.Kom.', 'TI', '2', 'D.1-606'],
  [18, '2026-12-07', '13:00', '15:00', '#2026101821', 'Sistem Operasi', 'TI Regular 2026 Rombel 3', 'Ir. Jumanto, S.Kom., M.Cs.', 'TI', '2(1)', 'D.1-706'],
  [19, '2026-12-07', '13:00', '15:00', '#2026101842', 'Sistem Operasi', 'TI Regular 2026 Rombel 4', 'Ir. Jumanto, S.Kom., M.Cs.', 'TI', '2(1)', 'D.1-706'],
  [20, '2026-12-08', '08:00', '10:00', '#2026101828', 'Manajemen Proyek', 'SI Reguler 2024 Rombel 1', 'Yahya Nur Ifriza, S.Pd., M.Kom.', 'SI', '3', 'D.1-802'],
  [21, '2026-12-08', '08:00', '10:00', '#2026107103', 'Pengantar Manajemen', 'SI Reguler 2026 Rombel 3', 'Alifa Rizqia Rachmawati, S.K.M., M.M.', 'SI', '2', 'D.1-604'],
  [22, '2026-12-08', '08:00', '10:00', '#2026103158', 'Teknik Multimedia', 'TI Regular 2024 Rombel 1', 'Abas Setiawan, S.Kom., M.Cs.', 'TI', '2(1)', 'D.1-502'],
  [23, '2026-12-08', '08:00', '10:00', '#2026101883', 'Analisis Algoritma', 'TI Regular 2025 Rombel 2', 'Ir. Jumanto, S.Kom., M.Cs.', 'TI', '3', 'D.1-706'],
  [24, '2026-12-08', '08:00', '10:00', '#2026101844', 'Teori Bahasa dan Otomata', 'TI Regular 2025 Rombel 3', 'Shona Chayy Bilqisth, S.Kom., M.Cs.', 'TI', '3', 'DC-4C'],
  [25, '2026-12-08', '10:00', '12:00', '#2026101832', 'Manajemen Proyek', 'SI Reguler 2024 Rombel 2', 'Yahya Nur Ifriza, S.Pd., M.Kom.', 'SI', '3', 'D.1-802'],
  [26, '2026-12-08', '10:00', '12:00', '#2026102366', 'Konsep Sistem Informasi', 'SI Reguler 2026 Rombel 1', 'Endang Sugiharti, S.Si., M.Kom.', 'SI', '3', 'D.1-323'],

  // Page 2 (No. 27 - 52)
  [27, '2026-12-08', '10:00', '12:00', '#2026102376', 'Konsep Sistem Informasi', 'SI Reguler 2026 Rombel 3', 'Endang Sugiharti, S.Si., M.Kom.', 'SI', '3', 'D.1-327'],
  [28, '2026-12-08', '10:00', '12:00', '#2026102943', 'Metodologi Penelitian', 'TI Regular 2024 Rombel 2', 'Ir. Much Aziz Muslim, S.Kom., M.Kom., Ph.D.', 'TI', '3', 'D.1-607'],
  [29, '2026-12-08', '10:00', '12:00', '#2026107144', 'Fisika', 'TI Regular 2026 Rombel 4', 'Prof. Dr. Masturi, M.Si.', 'TI', '3', 'D.2-314'],
  [30, '2026-12-08', '13:00', '15:00', '#2026102373', 'Riset Sistem Informasi', 'SI Reguler 2024 Rombel 1', 'Subhan, S.Pd., M.Pd., M.Kom.', 'SI', '3', 'D.1-804'],
  [31, '2026-12-08', '13:00', '15:00', '#2026101791', 'Statistika Terapan', 'SI Reguler 2025 Rombel 1', 'Zaenal Abidin, S.Si., M.Cs., Ph.D.', 'SI', '3', 'D.1-802'],
  [32, '2026-12-08', '13:00', '15:00', '#2026103162', 'Teknik Multimedia', 'TI Regular 2024 Rombel 2', 'Abas Setiawan, S.Kom., M.Cs.', 'TI', '2(1)', 'D.1-502'],
  [33, '2026-12-08', '13:00', '15:00', '#2026101664', 'Pemrograman Web', 'TI Regular 2024 Rombel 3', 'Anggyi Trisnawan Putra, S.Si., M.Si.', 'TI', '3(1)', 'DC-2A'],
  [34, '2026-12-08', '13:00', '15:00', '#2026102750', 'Teori Bahasa dan Otomata', 'TI Regular 2025 Rombel 4', 'Shona Chayy Bilqisth, S.Kom., M.Cs.', 'TI', '3', 'D.1-604'],
  [35, '2026-12-08', '13:00', '15:00', '#2026103898', 'Bahasa Inggris Informatika', 'TI Regular 2026 Rombel 4', 'M. Faris Al Hakim, S.Pd., M.Cs.', 'TI', '3', 'D.1-606'],
  [36, '2026-12-09', '08:00', '10:00', '#2026108040', 'Sistem Informasi Geografis', 'GIS_ ILKOM, TI SIG', 'Trida Ridho Fariz, S.Si., M.Sc.', 'SI + TI', '3', 'D.1-806'],
  [37, '2026-12-09', '08:00', '10:00', '#2026101688', 'Pemrograman Web', 'SI Reguler 2024 Rombel 2', 'M. Faris Al Hakim, S.Pd., M.Cs.', 'SI', '3(1)', 'DC-3B'],
  [38, '2026-12-09', '08:00', '10:00', '#2026102457', 'Kriptografi', 'TI Regular 2024 Rombel 1', 'Dr. Alamsyah, S.Si., M.Kom.', 'TI', '3', 'D.1-323'],
  [39, '2026-12-09', '08:00', '10:00', '#2026102455', 'Kriptografi', 'TI Regular 2024 Rombel 4', 'Dr. Alamsyah, S.Si., M.Kom.', 'TI', '3', 'D.1-323'],
  [40, '2026-12-09', '08:00', '10:00', '#2026102880', 'Dasar Pemrograman', 'TI Regular 2026 Rombel 1', 'Abas Setiawan, S.Kom., M.Cs.', 'TI', '1(1)', 'DC-3A'],
  [41, '2026-12-09', '10:00', '12:00', '#2026101695', 'Pemrograman Web', 'SI Reguler 2025 Rombel 1', 'M. Faris Al Hakim, S.Pd., M.Cs.', 'SI', '2(1)', 'D.1-327'],
  [42, '2026-12-09', '10:00', '12:00', '#2026102800', 'Pengantar Manajemen', 'SI Reguler 2026 Rombel 1', 'Alya Aulia Nurdin, S.Kom., M.Kom.', 'SI', '2', 'D.1-804'],
  [43, '2026-12-09', '10:00', '12:00', '#2026103888', 'Kriptografi', 'TI Regular 2024 Rombel 2', 'Dr. Alamsyah, S.Si., M.Kom.', 'TI', '3', 'D.1-323'],
  [44, '2026-12-09', '10:00', '12:00', '#2026103881', 'Kriptografi', 'TI Regular 2024 Rombel 3', 'Dr. Alamsyah, S.Si., M.Kom.', 'TI', '3', 'D.1-323'],
  [45, '2026-12-09', '10:00', '12:00', '#2026102759', 'Sosio-informatika dan Profesionalisme', 'TI Regular 2025 Rombel 4', 'Shona Chayy Bilqisth, S.Kom., M.Cs.', 'TI', '2', 'D.1-606'],
  [46, '2026-12-09', '10:00', '12:00', '#2026102396', 'Kalkulus', 'TI Regular 2026 Rombel 1', 'Subhan, S.Pd., M.Pd., M.Kom.', 'TI', '3', 'D.1-802'],
  [47, '2026-12-09', '10:00', '12:00', '#2026102399', 'Kalkulus', 'TI Regular 2026 Rombel 2', 'Subhan, S.Pd., M.Pd., M.Kom.', 'TI', '3', 'D.1-802'],
  [48, '2026-12-09', '13:00', '15:00', '#2026101805', 'Forensika Digital', 'SI Reguler 2023 Rombel 1', 'Bagus Winarko Nugroho, S.Pd., M.Kom.', 'SI', '3', 'D.1-804'],
  [49, '2026-12-09', '13:00', '15:00', '#2026101617', 'Jaringan Komputer', 'SI Reguler 2025 Rombel 1', 'Yahya Nur Ifriza, S.Pd., M.Kom.', 'SI', '2(1)', 'D.2-110'],
  [50, '2026-12-09', '13:00', '15:00', '#2026102316', 'Bahasa Inggris Sistem Informasi', 'SI Reguler 2026 Rombel 3', 'Endang Sugiharti, S.Si., M.Kom.', 'SI', '3', 'D.1-327'],
  [51, '2026-12-09', '13:00', '15:00', '#2026101720', 'Grafika Komputer', 'TI Regular 2024 Rombel 2', 'Abas Setiawan, S.Kom., M.Cs.', 'TI', '2(1)', 'DC-2A'],
  [52, '2026-12-09', '13:00', '15:00', '#2026101868', 'Komputer dan Masyarakat', 'TI Regular 2024 Rombel 3', 'Ir. Jumanto, S.Kom., M.Cs.', 'TI', '3', 'D.1-502'],

  // Page 3 (No. 53 - 78)
  [53, '2026-12-09', '13:00', '15:00', '#2026101870', 'Komputer dan Masyarakat', 'TI Regular 2024 Rombel 4', 'Ir. Jumanto, S.Kom., M.Cs.', 'TI', '3', 'D.1-502'],
  [54, '2026-12-09', '13:00', '15:00', '#2026109108', 'Sosio-informatika dan Profesionalisme', 'TI Regular 2025 Rombel 2', 'Alya Aulia Nurdin, S.Kom., M.Kom.', 'TI', '2', 'D.1-502'],
  [55, '2026-12-09', '13:00', '15:00', '#2026103895', 'Analisis Algoritma', 'TI Regular 2025 Rombel 3', 'M. Faris Al Hakim, S.Pd., M.Cs.', 'TI', '3', 'D.1-806'],
  [56, '2026-12-09', '13:00', '15:00', '#2026102440', 'Bahasa Inggris Informatika', 'TI Regular 2026 Rombel 3', 'Endang Sugiharti, S.Si., M.Kom.', 'TI', '3', 'D.1-323'],
  [57, '2026-12-10', '08:00', '10:00', '#2026101780', 'Bahasa Inggris Sistem Informasi', 'SI Reguler 2026 Rombel 1', 'Zaenal Abidin, S.Si., M.Cs., Ph.D.', 'SI', '3', 'D.1-706'],
  [58, '2026-12-10', '08:00', '10:00', '#2026102888', 'Grafika Komputer', 'TI Regular 2024 Rombel 4', 'Abas Setiawan, S.Kom., M.Cs.', 'TI', '2(1)', 'DC-3B'],
  [59, '2026-12-10', '08:00', '10:00', '#2026107166', 'Fisika', 'TI Regular 2026 Rombel 1', 'Dr. Drs. M. Aryono Adhi, M.Si.', 'TI', '3', 'D.2-314'],
  [60, '2026-12-10', '13:00', '15:00', '#2026110035', 'Analisis Proses Bisnis', 'SI Reguler 2024 Rombel 2', 'Bagus Winarko Nugroho, S.Pd., M.Kom.', 'SI', '2', 'D.1-802'],
  [61, '2026-12-10', '13:00', '15:00', '#2026108456', 'Statistika Terapan', 'SI Reguler 2025 Rombel 2', 'Alya Aulia Nurdin, S.Kom., M.Kom.', 'SI', '3', 'D.1-502'],
  [62, '2026-12-10', '13:00', '15:00', '#2026103882', 'Matematika Diskrit', 'TI Regular 2025 Rombel 1', 'Dr. Alamsyah, S.Si., M.Kom.', 'TI', '3', 'D.1-323'],
  [63, '2026-12-10', '15:00', '17:00', '#2026101853', 'Analisis Algoritma', 'TI Regular 2025 Rombel 1', 'Ir. Jumanto, S.Kom., M.Cs.', 'TI', '3', 'D.1-801'],
  [64, '2026-12-11', '08:00', '10:00', '#2026102748', 'Komputer dan Masyarakat', 'TI Regular 2024 Rombel 1', 'Shona Chayy Bilqisth, S.Kom., M.Cs.', 'TI', '3', 'D.1-802'],
  [65, '2026-12-11', '10:00', '12:00', '#2026102742', 'Analisis Proses Bisnis', 'SI Reguler 2024 Rombel 2', 'Shona Chayy Bilqisth, S.Kom., M.Cs.', 'SI', '2', 'D.1-802'],
  [66, '2026-12-11', '13:00', '15:00', '#2026108457', 'Pengantar Manajemen', 'SI Reguler 2026 Rombel 2', 'Alya Aulia Nurdin, S.Kom., M.Kom.', 'SI', '2', 'D.1-804'],
  [67, '2026-12-14', '08:00', '10:00', '#2026102806', 'Metodologi Penelitian', 'SI Reguler 2024 Rombel 2', 'Devi Ajeng Efrilianda, S.Kom., M.Kom.', 'SI', '3', 'D.1-502'],
  [68, '2026-12-14', '08:00', '10:00', '#2026102489', 'Pemrograman Berorientasi Objek', 'SI Reguler 2025 Rombel 1', 'Riza Arifudin, S.Pd., M.Cs.', 'SI', '2(1)', 'D.1-323'],
  [69, '2026-12-14', '08:00', '10:00', '#2026101679', 'Dasar Pemrograman', 'SI Reguler 2026 Rombel 1', 'Bagus Winarko Nugroho, S.Pd., M.Kom.', 'SI', '2(1)', 'DC-3B'],
  [70, '2026-12-14', '08:00', '10:00', '#2026108036', 'Matematika Dasar', 'SI Reguler 2026 Rombel 2', 'Muh. Fajar Safaatullah, S.Si., M.Si.', 'SI', '3', 'D.2-110'],
  [71, '2026-12-14', '08:00', '10:00', '#2026101607', 'Metodologi Penelitian', 'TI Regular 2024 Rombel 1', 'Florentina Yuni Arini, S.Kom., M.Cs., Ph.D.', 'TI', '3', 'DC-2B'],
  [72, '2026-12-14', '08:00', '10:00', '#2026101884', 'Sistem Informasi Manajemen', 'TI Regular 2024 Rombel 2', 'Ir. Jumanto, S.Kom., M.Cs.', 'TI', '3', 'D.1-706'],
  [73, '2026-12-14', '08:00', '10:00', '#2026108031', 'Kalkulus', 'TI Regular 2026 Rombel 4', 'Dr. rer. nat. Listiyanto, S.Pd., M.Sc.', 'TI', '3', 'D.1-804'],
  [74, '2026-12-14', '10:00', '12:00', '#2026103800', 'Perencanaan Strategis SI/TI', 'SI Reguler 2024 Rombel 1', 'Devi Ajeng Efrilianda, S.Kom., M.Kom.', 'SI', '3', 'D.1-502'],
  [75, '2026-12-14', '10:00', '12:00', '#2026102744', 'Keterampilan Interpersonal', 'SI Reguler 2024 Rombel 2', 'Shona Chayy Bilqisth, S.Kom., M.Cs.', 'SI', '2', 'D.1-806'],
  [76, '2026-12-14', '10:00', '12:00', '#2026108454', 'Matematika Dasar', 'SI Reguler 2026 Rombel 1', 'Ridho Adi Negoro, S.Pd., M.Pd.', 'SI', '3', 'D.2-110'],
  [77, '2026-12-14', '10:00', '12:00', '#2026101829', 'Teori Bahasa dan Otomata', 'TI Regular 2025 Rombel 1', 'Bagus Winarko Nugroho, S.Pd., M.Kom.', 'TI', '3', 'D.1-606'],
  [78, '2026-12-14', '10:00', '12:00', '#2026102491', 'Sistem Basis Data', 'TI Regular 2025 Rombel 2', 'Riza Arifudin, S.Pd., M.Cs.', 'TI', '2(1)', 'D.1-327'],

  // Page 4 (No. 79 - 104)
  [79, '2026-12-14', '10:00', '12:00', '#2026102756', 'Sosio-informatika dan Profesionalisme', 'TI Regular 2025 Rombel 3', 'Shona Chayy Bilqisth, S.Kom., M.Cs.', 'TI', '2', 'D.1-806'],
  [80, '2026-12-14', '13:00', '15:00', '#2026102809', 'Bisnis Digital', 'SI Reguler 2025 Rombel 1', 'Devi Ajeng Efrilianda, S.Kom., M.Kom.', 'SI', '3', 'D.1-502'],
  [81, '2026-12-14', '13:00', '15:00', '#2026101687', 'Dasar Pemrograman', 'SI Reguler 2026 Rombel 3', 'M. Faris Al Hakim, S.Pd., M.Cs.', 'SI', '2(1)', 'DC-3B'],
  [82, '2026-12-14', '13:00', '15:00', '#2026101614', 'Komputasi Awan', 'TI Regular 2023 Rombel 2', 'Yahya Nur Ifriza, S.Pd., M.Kom.', 'TI', '3', 'D.1-802'],
  [83, '2026-12-14', '13:00', '15:00', '#2026101666', 'Pemrograman Web', 'TI Regular 2024 Rombel 4', 'Anggyi Trisnawan Putra, S.Si., M.Si.', 'TI', '3(1)', 'DC-4B'],
  [84, '2026-12-14', '13:00', '15:00', '#2026103974', 'Interaksi Manusia dan Komputer', 'TI Regular 2025 Rombel 2', 'Alya Aulia Nurdin, S.Kom., M.Kom.', 'TI + SI', '3', 'D.1-604'],
  [85, '2026-12-14', '13:00', '15:00', '#2026102761', 'Bahasa Inggris Informatika', 'TI Regular 2026 Rombel 2', 'Abas Setiawan, S.Kom., M.Cs.', 'TI', '3', 'D.1-804'],
  [86, '2026-12-15', '08:00', '10:00', '#2026101856', 'Etika Profesi dan Profesional', 'SI Reguler 2025 Rombel 1', 'Florentina Yuni Arini, S.Kom., M.Cs., Ph.D.', 'SI', '2', 'D.1-806'],
  [87, '2026-12-15', '08:00', '10:00', '#2026101686', 'Dasar Pemrograman', 'SI Reguler 2026 Rombel 2', 'Bagus Winarko Nugroho, S.Pd., M.Kom.', 'SI', '2(1)', 'D.1-323'],
  [88, '2026-12-15', '08:00', '10:00', '#2026101937', 'Sistem Informasi Manajemen', 'TI Regular 2024 Rombel 4', 'Alya Aulia Nurdin, S.Kom., M.Kom.', 'TI', '3', 'D.1-804'],
  [89, '2026-12-15', '08:00', '10:00', '#2026103748', 'Analisis Algoritma', 'TI Regular 2025 Rombel 4', 'M. Faris Al Hakim, S.Pd., M.Cs.', 'TI', '3', 'D.1-606'],
  [90, '2026-12-15', '10:00', '12:00', '#2026107992', 'Perencanaan Sumber Daya Perusahaan', 'SI Reguler 2023 Rombel 1', 'Devi Ajeng Efrilianda, S.Kom., M.Kom.', 'SI', '3', 'D.1-606'],
  [91, '2026-12-15', '10:00', '12:00', '#2026101782', 'Metodologi Penelitian', 'SI Reguler 2024 Rombel 1', 'Zaenal Abidin, S.Si., M.Cs., Ph.D.', 'SI', '3', 'D.1-706'],
  [92, '2026-12-15', '10:00', '12:00', '#2026101857', 'Etika Profesi dan Profesional', 'SI Reguler 2025 Rombel 2', 'Florentina Yuni Arini, S.Kom., M.Cs., Ph.D.', 'SI', '2', 'D.1-806'],
  [93, '2026-12-15', '10:00', '12:00', '#2026101620', 'Jaringan Komputer', 'TI Regular 2025 Rombel 2', 'Bagus Winarko Nugroho, S.Pd., M.Kom.', 'TI', '2(1)', 'D.2-110'],
  [94, '2026-12-15', '10:00', '12:00', '#2026101732', 'Sistem Basis Data', 'TI Regular 2025 Rombel 3', 'Riza Arifudin, S.Pd., M.Cs.', 'TI', '2(1)', 'D.1-327'],
  [95, '2026-12-15', '10:00', '12:00', '#2026101736', 'Dasar Pemrograman', 'TI Regular 2026 Rombel 2', 'M. Faris Al Hakim, S.Pd., M.Cs.', 'TI', '1(1)', 'D.1-323'],
  [96, '2026-12-15', '13:00', '15:00', '#2026103823', 'Riset Sistem Informasi', 'SI Reguler 2024 Rombel 2', 'Devi Ajeng Efrilianda, S.Kom., M.Kom.', 'SI', '3', 'D.1-327'],
  [97, '2026-12-15', '13:00', '15:00', '#2026102497', 'Pemrograman Berorientasi Objek', 'SI Reguler 2025 Rombel 2', 'Riza Arifudin, S.Pd., M.Cs.', 'SI', '2(1)', 'D.1-323'],
  [98, '2026-12-15', '13:00', '15:00', '#2026101619', 'Jaringan Komputer', 'TI Regular 2025 Rombel 1', 'Yahya Nur Ifriza, S.Pd., M.Kom.', 'TI', '2(1)', 'D.2-110'],
  [99, '2026-12-15', '13:00', '15:00', '#2026108466', 'Technoprenurship', 'TI Regular 2025 Rombel 3, SI 2025 R1 B Techno', 'Alya Aulia Nurdin, S.Kom., M.Kom.', 'TI + SI', '2', 'D.1-604'],
  [100, '2026-12-15', '13:00', '15:00', '#2026101774', 'Sistem Operasi', 'TI Regular 2026 Rombel 1', 'Ir. Much Aziz Muslim, S.Kom., M.Kom., Ph.D.', 'TI', '2(1)', 'D.1-706'],
  [101, '2026-12-16', '08:00', '10:00', '#2026109073', 'Manajemen Layanan TI', 'SI Reguler 2024 Rombel 1', 'Alya Aulia Nurdin, S.Kom., M.Kom.', 'SI', '2', 'D.1-804'],
  [102, '2026-12-16', '08:00', '10:00', '#2026101865', 'Konsep Sistem Informasi', 'SI Reguler 2026 Rombel 2', 'Ir. Jumanto, S.Kom., M.Cs.', 'SI', '3', 'D.1-706'],
  [103, '2026-12-16', '08:00', '10:00', '#2026101659', 'Pemrograman Web', 'TI Regular 2024 Rombel 1', 'Anggyi Trisnawan Putra, S.Si., M.Si.', 'TI', '3(1)', 'DC-4B'],
  [104, '2026-12-16', '08:00', '10:00', '#2026107986', 'Technoprenurship', 'TI Regular 2025 Rombel 1, SI 2025 R1 A Techno', 'Devi Ajeng Efrilianda, S.Kom., M.Kom.', 'TI + SI', '2', 'D.1-804'],

  // Page 5 (No. 105 - 130)
  [105, '2026-12-16', '08:00', '10:00', '#2026102755', 'Teori Bahasa dan Otomata', 'TI Regular 2025 Rombel 2', 'Bagus Winarko Nugroho, S.Pd., M.Kom.', 'TI', '3', 'D.1-502'],
  [106, '2026-12-16', '08:00', '10:00', '#2026101608', 'Interaksi Manusia dan Komputer', 'TI Regular 2025 Rombel 3', 'Florentina Yuni Arini, S.Kom., M.Cs., Ph.D.', 'TI', '3', 'D.1-604'],
  [107, '2026-12-16', '08:00', '10:00', '#2026101615', 'Jaringan Komputer', 'TI Regular 2025 Rombel 4', 'Yahya Nur Ifriza, S.Pd., M.Kom.', 'TI', '2(1)', 'D.2-110'],
  [108, '2026-12-16', '10:00', '12:00', '#2026103819', 'Perencanaan Strategis SI/TI', 'SI Reguler 2024 Rombel 2', 'Devi Ajeng Efrilianda, S.Kom., M.Kom.', 'SI', '3', 'D.1-806'],
  [109, '2026-12-16', '10:00', '12:00', '#2026101705', 'Pemrograman Web', 'SI Reguler 2025 Rombel 2', 'Bagus Winarko Nugroho, S.Pd., M.Kom.', 'SI', '2(1)', 'DC-3A'],
  [110, '2026-12-16', '10:00', '12:00', '#2026101660', 'Pemrograman Web', 'TI Regular 2024 Rombel 2', 'Anggyi Trisnawan Putra, S.Si., M.Si.', 'TI', '3(1)', 'DC-4B'],
  [111, '2026-12-16', '10:00', '12:00', '#2026101616', 'Jaringan Komputer', 'TI Regular 2025 Rombel 3', 'Yahya Nur Ifriza, S.Pd., M.Kom.', 'TI', '2(1)', 'D.2-110'],
  [112, '2026-12-16', '10:00', '12:00', '#2026101784', 'Sistem Operasi', 'TI Regular 2026 Rombel 2', 'Ir. Much Aziz Muslim, S.Kom., M.Kom., Ph.D.', 'TI', '2(1)', 'D.1-706'],
  [113, '2026-12-16', '13:00', '15:00', '#2026108686', 'Manajemen Layanan TI', 'SI Reguler 2024 Rombel 2', 'Alya Aulia Nurdin, S.Kom., M.Kom.', 'SI', '2', 'DC-4A'],
  [114, '2026-12-16', '13:00', '15:00', '#2026102788', 'Bisnis Digital', 'SI Reguler 2025 Rombel 2', 'Devi Ajeng Efrilianda, S.Kom., M.Kom.', 'SI', '3', 'D.1-323'],
  [115, '2026-12-16', '13:00', '15:00', '#2026102424', 'Algoritma Genetika', 'TI Regular 2023 Rombel 1', 'Endang Sugiharti, S.Si., M.Kom.', 'TI', '3', 'D.1-706'],
  [116, '2026-12-16', '13:00', '15:00', '#2026101742', 'Teknik Multimedia', 'TI Regular 2024 Rombel 3', 'Shona Chayy Bilqisth, S.Kom., M.Cs.', 'TI', '2(1)', 'DC-3B'],
  [117, '2026-12-16', '13:00', '15:00', '#2026102487', 'Sistem Basis Data', 'TI Regular 2025 Rombel 1', 'Riza Arifudin, S.Pd., M.Cs.', 'TI', '2(1)', 'D.1-327'],
  [118, '2026-12-16', '13:00', '15:00', '#2026108032', 'Kalkulus', 'TI Regular 2026 Rombel 3', 'Dr. rer. nat. Listiyanto, S.Pd., M.Sc.', 'TI', '3', 'D.1-604'],
  [119, '2026-12-17', '08:00', '10:00', '#2026104041', 'Pemrograman Web', 'SI Reguler 2024 Rombel 1', 'Bagus Winarko Nugroho, S.Pd., M.Kom.', 'SI', '3(1)', 'D.1-327'],
  [120, '2026-12-17', '08:00', '10:00', '#2026102803', 'Bahasa Inggris Sistem Informasi', 'SI Reguler 2026 Rombel 2', 'Devi Ajeng Efrilianda, S.Kom., M.Kom.', 'SI', '3', 'D.1-604'],
  [121, '2026-12-17', '08:00', '10:00', '#2026101912', 'Sistem Informasi Manajemen', 'TI Regular 2024 Rombel 1', 'Ir. Jumanto, S.Kom., M.Cs.', 'TI', '3', 'D.1-804'],
  [122, '2026-12-17', '08:00', '10:00', '#2026102747', 'Komputer dan Masyarakat', 'TI Regular 2024 Rombel 2', 'Shona Chayy Bilqisth, S.Kom., M.Cs.', 'TI', '3', 'D.1-802'],
  [123, '2026-12-17', '08:00', '10:00', '#2026101609', 'Interaksi Manusia dan Komputer', 'TI Regular 2025 Rombel 1', 'Florentina Yuni Arini, S.Kom., M.Cs., Ph.D.', 'TI', '3', 'D.2-110'],
  [124, '2026-12-17', '13:00', '15:00', '#2026101718', 'Grafika Komputer', 'TI Regular 2024 Rombel 1', 'Abas Setiawan, S.Kom., M.Cs.', 'TI', '2(1)', 'DC-4A'],
  [125, '2026-12-17', '13:00', '15:00', '#2026101918', 'Sistem Informasi Manajemen', 'TI Regular 2024 Rombel 3', 'Ir. Jumanto, S.Kom., M.Cs.', 'TI', '3', 'D.1-804'],
  [126, '2026-12-17', '13:00', '15:00', '#2026102753', 'Teknik Multimedia', 'TI Regular 2024 Rombel 4', 'Shona Chayy Bilqisth, S.Kom., M.Cs.', 'TI', '2(1)', 'DC-3B'],
  [127, '2026-12-17', '13:00', '15:00', '#2026107988', 'Technoprenurship', 'TI Regular 2025 Rombel 2, SI 2025 R2 A Techno', 'Devi Ajeng Efrilianda, S.Kom., M.Kom.', 'TI + SI', '2', 'D.1-806'],
  [128, '2026-12-18', '08:00', '10:00', '#2026101610', 'Metodologi Penelitian', 'TI Regular 2024 Rombel 4', 'Florentina Yuni Arini, S.Kom., M.Cs., Ph.D.', 'TI', '3', 'D.2-110'],
  [129, '2026-12-18', '08:00', '10:00', '#2026110567', 'Jaringan Syaraf Tiruan', 'TI Susulan', 'Ir. Jumanto, S.Kom., M.Cs.', 'TI', '3', 'D.2-314'],
  [130, '2026-12-18', '09:00', '11:00', '#2026101681', 'Dasar Pemrograman', 'TI Regular 2026 Rombel 3', 'Anggyi Trisnawan Putra, S.Si., M.Si.', 'TI', '1(1)', 'DC-3A'],

  // Page 6 (No. 131 - 133)
  [131, '2026-12-18', '10:00', '12:00', '#2026108455', 'Interaksi Manusia dan Komputer', 'TI Regular 2025 Rombel 4', 'Alya Aulia Nurdin, S.Kom., M.Kom.', 'TI', '3', 'D.1-606'],
  [132, '2026-12-18', '13:00', '15:00', '#2026108468', 'Technoprenurship', 'SI 2025 R2 B Techno, TI Regular 2025 Rombel 4', 'Alya Aulia Nurdin, S.Kom., M.Kom.', 'TI + SI', '2', 'D.1-502'],
  [133, '2026-12-18', '13:00', '15:00', '#2026103890', 'Metodologi Penelitian', 'TI Regular 2024 Rombel 3', 'Dr. Alamsyah, S.Si., M.Kom.', 'TI', '3', 'D.1-323'],
];

export const UAS_SCHEDULES: ScheduleEntry[] = RAW_SCHEDULES.map(
  ([no, date, startTime, endTime, kodeJadwal, mataKuliah, rombel, pengawas, prodi, sks, roomId]) => ({
    no,
    date,
    startTime,
    endTime,
    kodeJadwal,
    mataKuliah,
    rombel,
    pengawas,
    prodi,
    sks,
    roomId,
  })
);

export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

const ID_DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const ID_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

export function formatIndonesianDate(date: Date): string {
  const day = ID_DAYS[date.getDay()];
  const d = date.getDate();
  const mon = ID_MONTHS[date.getMonth()];
  const y = date.getFullYear();
  return `${day}, ${d} ${mon} ${y}`;
}

export function formatShortClock(date: Date): string {
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

export function getRoomScheduleStatus(roomId: string, now: Date): RoomScheduleStatus {
  const dateKey = toDateKey(now);
  const nowMins = now.getHours() * 60 + now.getMinutes();

  const todaySchedules = UAS_SCHEDULES.filter(
    (item) => item.roomId === roomId && item.date === dateKey
  ).sort((a, b) => toMinutes(a.startTime) - toMinutes(b.startTime));

  const activeSchedules = todaySchedules.filter(
    (item) => toMinutes(item.startTime) <= nowMins && nowMins < toMinutes(item.endTime)
  );

  const nextSchedule =
    todaySchedules.find((item) => toMinutes(item.startTime) > nowMins) ?? null;

  const isScheduledNow = activeSchedules.length > 0;
  const minutesUntilNext = nextSchedule ? toMinutes(nextSchedule.startTime) - nowMins : null;
  const isStartingSoon =
    !isScheduledNow && minutesUntilNext !== null && minutesUntilNext > 0 && minutesUntilNext <= 5;

  let availabilityText = 'Tersedia hingga selesai hari ini';
  if (activeSchedules.length > 0) {
    const latestEnd = activeSchedules.reduce((max, item) =>
      toMinutes(item.endTime) > toMinutes(max.endTime) ? item : max
    ).endTime;
    availabilityText = `Sedang dipakai UAS hingga ${latestEnd}`;
  } else if (nextSchedule) {
    availabilityText = `Sekarang hingga ${nextSchedule.startTime}`;
  }

  return {
    activeSchedules,
    nextSchedule,
    todaySchedules,
    isScheduledNow,
    minutesUntilNext,
    isStartingSoon,
    availabilityText,
  };
}
