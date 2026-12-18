export type BuildingId = 'D.1' | 'D.2' | 'DC' | 'B11';

export type Facility = 'AC' | 'TV' | 'Stopkontak';

export type RouteName =
  | 'splash'
  | 'onboarding'
  | 'login'
  | 'register'
  | 'otp'
  | 'beranda'
  | 'ruang'
  | 'filter'
  | 'detail'
  | 'riwayat'
  | 'profil'
  | 'pengaturan'
  | 'favorit'
  | 'laporan';

export type TabName = 'beranda' | 'ruang' | 'riwayat' | 'profil';

export type NavDirection = 'none' | 'fade' | 'tab-left' | 'tab-right' | 'push' | 'pop';

export interface Room {
  id: string;
  code: string;
  name: string;
  building: BuildingId;
  floor: number;
  facilities: Facility[];
  capacity: number;
  tagline: string;
}

export interface ScheduleEntry {
  no: number;
  date: string; // 'YYYY-MM-DD'
  startTime: string; // 'HH:MM'
  endTime: string; // 'HH:MM'
  kodeJadwal: string;
  mataKuliah: string;
  rombel: string;
  pengawas: string;
  prodi: string;
  sks: string;
  roomId: string;
}

export interface RoomScheduleStatus {
  activeSchedules: ScheduleEntry[];
  nextSchedule: ScheduleEntry | null;
  todaySchedules: ScheduleEntry[];
  isScheduledNow: boolean;
  minutesUntilNext: number | null;
  isStartingSoon: boolean;
  availabilityText: string;
}

export interface ActiveScheduleWarning {
  id: string;
  kind: 'soon' | 'started';
  roomId: string;
  roomName: string;
  mataKuliah: string;
  rombel: string;
  startTime: string;
  endTime: string;
  minutesLeft?: number;
}

export interface User {
  username: string;
  displayName: string;
  email: string;
}

export interface CheckInRecord {
  id: string;
  roomId: string;
  roomName: string;
  building: BuildingId;
  floor: number;
  startTime: string;
  endTime: string;
  dateLabel: string;
  status: 'active' | 'completed';
}

export interface ReportItem {
  id: string;
  title: string;
  comment: string;
  imageDataUrl?: string;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  timeLabel: string;
  read: boolean;
}

export interface RoomFilters {
  buildings: BuildingId[];
  floors: number[];
  facilities: Facility[];
  onlyAvailable: boolean;
}

export interface PendingRegistration {
  username: string;
  email: string;
  password: string;
}
