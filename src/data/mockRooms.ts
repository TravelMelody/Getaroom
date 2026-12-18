import type { BuildingId, CheckInRecord, Facility, NotificationItem, Room } from '../types';

export const BUILDINGS: {
  id: BuildingId;
  label: string;
  shortLabel: string;
  subtitle: string;
  floors: number[];
}[] = [
  {
    id: 'D.1',
    label: 'Gedung D.1',
    shortLabel: 'D.1',
    subtitle: 'Gedung Kuliah FMIPA',
    floors: [3, 5, 6, 7, 8],
  },
  {
    id: 'D.2',
    label: 'Gedung D.2',
    shortLabel: 'D.2',
    subtitle: 'Lab & Kuliah FMIPA',
    floors: [1, 3],
  },
  {
    id: 'DC',
    label: 'Digital Center',
    shortLabel: 'DC',
    subtitle: 'Lab Komputer FMIPA',
    floors: [2, 3, 4],
  },
  {
    id: 'B11',
    label: 'Gedung B11',
    shortLabel: 'B11',
    subtitle: 'Gedung Kuliah Bersama',
    floors: [1, 2, 3],
  },
];

export const FLOORS = [1, 2, 3, 4, 5, 6, 7, 8];

export const FACILITIES: Facility[] = ['AC', 'TV', 'Stopkontak'];

const FLOOR_LAYOUTS: Record<BuildingId, Record<number, string[]>> = {
  'D.1': {
    3: ['301', '304', '305', '323', '325', '327'],
    5: ['501', '502', '503', '504', '505', '506'],
    6: ['601', '603', '604', '605', '606', '607'],
    7: ['701', '702', '703', '704', '705', '706'],
    8: ['801', '802', '803', '804', '805', '806'],
  },
  'D.2': {
    1: ['108', '109', '110', '111', '112', '113'],
    3: ['311', '312', '313', '314', '315', '316'],
  },
  DC: {
    2: ['2A', '2B', '2C', '2D'],
    3: ['3A', '3B', '3C', '3D'],
    4: ['4A', '4B', '4C', '4D'],
  },
  B11: {
    1: ['101', '102', '103', '104'],
    2: ['201', '202', '203', '204'],
    3: ['301', '302', '303', '304'],
  },
};

const FACILITY_PRESETS: Facility[][] = [
  ['AC', 'TV', 'Stopkontak'],
  ['AC', 'Stopkontak'],
  ['AC', 'TV', 'Stopkontak'],
  ['AC', 'TV'],
  ['AC', 'Stopkontak'],
  ['AC', 'TV', 'Stopkontak'],
];

const TAGLINES = [
  'Satu ruang untuk ide-ide besarmu.',
  'Tenang, adem, dan pas buat diskusi kelompok.',
  'Cahaya alami melimpah untuk fokus maksimal.',
  'Cocok untuk kerja tim maupun belajar mandiri.',
  'Sudut nyaman di tengah padatnya jadwal kuliah.',
  'Siap dipakai untuk presentasi dan brainstorming.',
];

function buildRooms(): Room[] {
  const rooms: Room[] = [];

  BUILDINGS.forEach((b, bIdx) => {
    const floorMap = FLOOR_LAYOUTS[b.id];
    b.floors.forEach((floor) => {
      const codes = floorMap[floor] ?? [];
      codes.forEach((code, idx) => {
        const id = `${b.id}-${code}`;
        const displayName = b.id === 'DC' ? `Digital Center ${code}` : `${b.id} ${code}`;
        const facilities: Facility[] =
          b.id === 'DC'
            ? ['AC', 'TV', 'Stopkontak']
            : b.id === 'D.1' && floor === 6 && code === '606'
              ? ['AC', 'TV', 'Stopkontak']
              : FACILITY_PRESETS[(bIdx + floor + idx) % FACILITY_PRESETS.length];

        rooms.push({
          id,
          code,
          name: displayName,
          building: b.id,
          floor,
          facilities,
          capacity: b.id === 'DC' ? 36 + (idx % 2) * 4 : 30 + ((idx + floor) % 4) * 5,
          tagline:
            b.id === 'D.1' && floor === 6 && code === '606'
              ? 'Satu ruang untuk ide-ide besarmu.'
              : TAGLINES[(bIdx + floor + idx) % TAGLINES.length],
        });
      });
    });
  });

  return rooms;
}

export const INITIAL_ROOMS: Room[] = buildRooms();

export const INITIAL_FAVORITES: string[] = ['D.1-604', 'D.1-606', 'D.1-802', 'DC-3B'];

export const INITIAL_HISTORY: CheckInRecord[] = [
  {
    id: 'hist-1',
    roomId: 'D.1-604',
    roomName: 'D.1 604',
    building: 'D.1',
    floor: 6,
    startTime: '15:30',
    endTime: '16:45',
    dateLabel: 'Kemarin',
    status: 'completed',
  },
  {
    id: 'hist-2',
    roomId: 'D.1-606',
    roomName: 'D.1 606',
    building: 'D.1',
    floor: 6,
    startTime: '12:15',
    endTime: '13:00',
    dateLabel: '2 hari lalu',
    status: 'completed',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Jadwal UAS Rumpun Ilkom Aktif',
    body: 'Status ruang otomatis menyesuaikan Jadwal UAS FMIPA UNNES (07–18 Des 2026).',
    timeLabel: 'Baru saja',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'Tips Penggunaan Ruang',
    body: 'Jangan lupa check-out di menu Riwayat setelah selesai memakai ruangan ya.',
    timeLabel: '1 jam lalu',
    read: false,
  },
];
