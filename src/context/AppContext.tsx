import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  BUILDINGS,
  INITIAL_FAVORITES,
  INITIAL_HISTORY,
  INITIAL_NOTIFICATIONS,
  INITIAL_ROOMS,
} from '../data/mockRooms';
import { getRoomScheduleStatus } from '../data/schedules';
import type {
  ActiveScheduleWarning,
  BuildingId,
  CheckInRecord,
  Facility,
  NavDirection,
  NotificationItem,
  PendingRegistration,
  ReportItem,
  Room,
  RoomFilters,
  RoomScheduleStatus,
  RouteName,
  TabName,
  User,
} from '../types';

const STORAGE_KEY = 'getaroom_app_state_v1';
const VALID_BUILDINGS = new Set<BuildingId>(BUILDINGS.map((b) => b.id));
const VALID_ROOM_IDS = new Set<string>(INITIAL_ROOMS.map((r) => r.id));

interface PersistedState {
  hasSeenOnboarding: boolean;
  user: User | null;
  favorites: string[];
  activeCheckIn: CheckInRecord | null;
  checkInHistory: CheckInRecord[];
  reports: ReportItem[];
  notificationsEnabled: boolean;
  notifications: NotificationItem[];
  appRating: number | null;
  selectedBuilding: BuildingId;
  selectedFloor: number;
  filters: RoomFilters;
  searchQuery: string;
}

const DEFAULT_FILTERS: RoomFilters = {
  buildings: [],
  floors: [],
  facilities: [],
  onlyAvailable: false,
};

const DEFAULT_PERSISTED: PersistedState = {
  hasSeenOnboarding: false,
  user: null,
  favorites: INITIAL_FAVORITES,
  activeCheckIn: null,
  checkInHistory: INITIAL_HISTORY,
  reports: [],
  notificationsEnabled: true,
  notifications: INITIAL_NOTIFICATIONS,
  appRating: null,
  selectedBuilding: 'D.1',
  selectedFloor: 6,
  filters: DEFAULT_FILTERS,
  searchQuery: '',
};

function sanitizePersistedState(parsed: Partial<PersistedState>): PersistedState {
  const building: BuildingId =
    parsed.selectedBuilding && VALID_BUILDINGS.has(parsed.selectedBuilding)
      ? parsed.selectedBuilding
      : 'D.1';
  const buildingMeta = BUILDINGS.find((b) => b.id === building) ?? BUILDINGS[0];
  const floor =
    parsed.selectedFloor && buildingMeta.floors.includes(parsed.selectedFloor)
      ? parsed.selectedFloor
      : buildingMeta.floors[0];

  const rawFilters = parsed.filters ?? DEFAULT_FILTERS;
  const cleanBuildings = (rawFilters.buildings ?? []).filter((b) => VALID_BUILDINGS.has(b));

  const cleanFavorites = (parsed.favorites ?? INITIAL_FAVORITES).filter((id) =>
    VALID_ROOM_IDS.has(id)
  );

  const cleanActive =
    parsed.activeCheckIn && VALID_ROOM_IDS.has(parsed.activeCheckIn.roomId)
      ? parsed.activeCheckIn
      : null;

  return {
    ...DEFAULT_PERSISTED,
    ...parsed,
    hasSeenOnboarding: Boolean(parsed.hasSeenOnboarding),
    selectedBuilding: building,
    selectedFloor: floor,
    favorites: cleanFavorites,
    activeCheckIn: cleanActive,
    filters: {
      ...DEFAULT_FILTERS,
      ...rawFilters,
      buildings: cleanBuildings,
    },
  };
}

function loadPersistedState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return sanitizePersistedState(parsed);
  } catch {
    return DEFAULT_PERSISTED;
  }
}

function formatTime(date: Date): string {
  const h = String(date.getHours()).padStart(2, '0');
  const m = String(date.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

function formatDisplayNameFromEmail(email: string): string {
  const local = email.split('@')[0] || 'Mahasiswa UNNES';
  const cleaned = local.replace(/[._-]+/g, ' ').trim();
  if (!cleaned) return 'Mahasiswa UNNES';
  return cleaned
    .split(/\s+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

interface ToastState {
  id: number;
  message: string;
  tone: 'info' | 'success' | 'error';
}

interface AppContextValue {
  route: RouteName;
  navDirection: NavDirection;
  showSplash: boolean;
  activeTab: TabName;
  selectedRoomId: string;
  selectedRoom: Room;
  rooms: Room[];
  hasSeenOnboarding: boolean;
  user: User | null;
  pendingRegistration: PendingRegistration | null;
  favorites: string[];
  activeCheckIn: CheckInRecord | null;
  checkInHistory: CheckInRecord[];
  reports: ReportItem[];
  notificationsEnabled: boolean;
  notifications: NotificationItem[];
  unreadNotificationCount: number;
  appRating: number | null;
  selectedBuilding: BuildingId;
  selectedFloor: number;
  filters: RoomFilters;
  searchQuery: string;
  toast: ToastState | null;
  activeScheduleWarning: ActiveScheduleWarning | null;
  dismissActiveScheduleWarning: () => void;
  effectiveNow: Date;
  simulatedDateTime: string | null;
  isSimulated: boolean;
  setSimulatedDateTime: (value: string | null) => void;
  getRoomStatus: (roomId: string) => RoomScheduleStatus;
  isRoomOccupied: (room: Room) => boolean;
  isRoomOccupiedByMe: (room: Room) => boolean;
  navigate: (to: RouteName, opts?: { roomId?: string; resetStack?: boolean }) => void;
  goBack: () => void;
  openRoomDetail: (roomId: string) => void;
  setSelectedBuilding: (building: BuildingId) => void;
  setSelectedFloor: (floor: number) => void;
  setSearchQuery: (q: string) => void;
  setFilters: (filters: RoomFilters) => void;
  clearFilters: () => void;
  toggleBuildingFilter: (building: BuildingId) => void;
  toggleFloorFilter: (floor: number) => void;
  toggleFacilityFilter: (facility: Facility) => void;
  login: (email: string) => void;
  loginWithUnnesId: () => void;
  startRegistration: (username: string, email: string, password: string) => void;
  completeOtpVerification: () => void;
  logout: () => void;
  checkInRoom: (roomId: string) => boolean;
  checkOutActiveRoom: () => void;
  toggleFavorite: (roomId: string) => void;
  addReport: (title: string, comment: string, imageDataUrl?: string) => void;
  deleteReport: (reportId: string) => void;
  toggleNotifications: () => void;
  markNotificationsRead: () => void;
  setAppRating: (stars: number) => void;
  showToast: (message: string, tone?: 'info' | 'success' | 'error') => void;
  completeOnboarding: () => void;
  dismissSplash: () => void;
  replaySplash: () => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const ROUTE_TO_TAB: Partial<Record<RouteName, TabName>> = {
  beranda: 'beranda',
  ruang: 'ruang',
  filter: 'ruang',
  riwayat: 'riwayat',
  profil: 'profil',
  pengaturan: 'profil',
  favorit: 'profil',
  laporan: 'profil',
};

const TAB_ORDER: RouteName[] = ['beranda', 'ruang', 'riwayat', 'profil'];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadPersistedState);
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [routeStack, setRouteStack] = useState<RouteName[]>(() => {
    const initial = loadPersistedState();
    if (!initial.hasSeenOnboarding) return ['onboarding'];
    return [initial.user ? 'beranda' : 'login'];
  });
  const [navDirection, setNavDirection] = useState<NavDirection>('none');
  const [selectedRoomId, setSelectedRoomId] = useState<string>('D.1-606');
  const [pendingRegistration, setPendingRegistration] = useState<PendingRegistration | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  // Live clock (ticks every 15s) + optional time simulator
  const [liveNow, setLiveNow] = useState<Date>(() => new Date());
  const [simulatedDateTime, setSimulatedDateTime] = useState<string | null>(null);
  const [activeScheduleWarning, setActiveScheduleWarning] =
    useState<ActiveScheduleWarning | null>(null);
  const notifiedWarningKeysRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLiveNow(new Date());
    }, 15000);
    return () => window.clearInterval(interval);
  }, []);

  const effectiveNow = useMemo(() => {
    if (!simulatedDateTime) return liveNow;
    const parsed = new Date(simulatedDateTime);
    return Number.isNaN(parsed.getTime()) ? liveNow : parsed;
  }, [liveNow, simulatedDateTime]);

  const isSimulated = simulatedDateTime !== null;

  useEffect(() => {
    const active = state.activeCheckIn;
    if (!active) {
      setActiveScheduleWarning(null);
      return;
    }

    const status = getRoomScheduleStatus(active.roomId, effectiveNow);

    if (status.isStartingSoon && status.nextSchedule) {
      const next = status.nextSchedule;
      const key = `${active.id}:${next.no}:soon`;
      if (!notifiedWarningKeysRef.current.has(key)) {
        notifiedWarningKeysRef.current.add(key);
        const mins = status.minutesUntilNext ?? 5;
        setActiveScheduleWarning({
          id: key,
          kind: 'soon',
          roomId: active.roomId,
          roomName: active.roomName,
          mataKuliah: next.mataKuliah,
          rombel: next.rombel,
          startTime: next.startTime,
          endTime: next.endTime,
          minutesLeft: mins,
        });
        setState((prev) =>
          prev.notificationsEnabled
            ? {
                ...prev,
                notifications: [
                  {
                    id: `notif-warn-${Date.now()}`,
                    title: `${active.roomName} Dipakai ${mins} Menit Lagi`,
                    body: `Jadwal UAS ${next.mataKuliah} (${next.startTime}-${next.endTime}) segera dimulai. Check-in kamu tetap aktif.`,
                    timeLabel: 'Baru saja',
                    read: false,
                  },
                  ...prev.notifications,
                ],
              }
            : prev
        );
      }
    } else if (status.isScheduledNow && status.activeSchedules.length > 0) {
      const exam = status.activeSchedules[0];
      const key = `${active.id}:${exam.no}:started`;
      if (!notifiedWarningKeysRef.current.has(key)) {
        notifiedWarningKeysRef.current.add(key);
        setActiveScheduleWarning({
          id: key,
          kind: 'started',
          roomId: active.roomId,
          roomName: active.roomName,
          mataKuliah: exam.mataKuliah,
          rombel: exam.rombel,
          startTime: exam.startTime,
          endTime: exam.endTime,
        });
        setState((prev) =>
          prev.notificationsEnabled
            ? {
                ...prev,
                notifications: [
                  {
                    id: `notif-start-${Date.now()}`,
                    title: `Jadwal ${active.roomName} Dimulai`,
                    body: `UAS ${exam.mataKuliah} (${exam.startTime}-${exam.endTime}) telah tiba. Check-in kamu tetap aktif tanpa diakhiri otomatis.`,
                    timeLabel: 'Baru saja',
                    read: false,
                  },
                  ...prev.notifications,
                ],
              }
            : prev
        );
      }
    }
  }, [state.activeCheckIn, effectiveNow]);

  const dismissActiveScheduleWarning = () => {
    setActiveScheduleWarning(null);
  };

  const route = routeStack[routeStack.length - 1] ?? (state.user ? 'beranda' : 'login');

  const activeTab: TabName = useMemo(() => {
    for (let i = routeStack.length - 1; i >= 0; i--) {
      const mapped = ROUTE_TO_TAB[routeStack[i]];
      if (mapped) return mapped;
    }
    return 'beranda';
  }, [routeStack]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in private browsing
    }
  }, [state]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast((prev) => (prev && prev.id === toast.id ? null : prev));
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (message: string, tone: 'info' | 'success' | 'error' = 'info') => {
    setToast({ id: Date.now() + Math.random(), message, tone });
  };

  const navigate = (to: RouteName, opts?: { roomId?: string; resetStack?: boolean }) => {
    if (opts?.roomId) {
      setSelectedRoomId(opts.roomId);
    }
    const from = routeStack[routeStack.length - 1] ?? (state.user ? 'beranda' : 'login');
    if (from !== to) {
      const fromTabIdx = TAB_ORDER.indexOf(from);
      const toTabIdx = TAB_ORDER.indexOf(to);
      if (fromTabIdx !== -1 && toTabIdx !== -1) {
        setNavDirection(toTabIdx > fromTabIdx ? 'tab-right' : 'tab-left');
      } else if (opts?.resetStack) {
        setNavDirection('fade');
      } else {
        setNavDirection('push');
      }
    }
    setRouteStack((prev) => {
      if (opts?.resetStack) return [to];
      if (prev[prev.length - 1] === to) return prev;
      return [...prev, to];
    });
  };

  const goBack = () => {
    setNavDirection('pop');
    setRouteStack((prev) => {
      if (prev.length <= 1) return [state.user ? 'beranda' : 'login'];
      return prev.slice(0, -1);
    });
  };

  const openRoomDetail = (roomId: string) => {
    navigate('detail', { roomId });
  };

  const rooms = INITIAL_ROOMS;

  const selectedRoom = useMemo(() => {
    return (
      rooms.find((r) => r.id === selectedRoomId) ??
      rooms.find((r) => r.id === 'D.1-606') ??
      rooms[0]
    );
  }, [rooms, selectedRoomId]);

  const getRoomStatus = (roomId: string): RoomScheduleStatus => {
    return getRoomScheduleStatus(roomId, effectiveNow);
  };

  const isRoomOccupiedByMe = (room: Room) => state.activeCheckIn?.roomId === room.id;

  const isRoomOccupied = (room: Room) => {
    const schedule = getRoomScheduleStatus(room.id, effectiveNow);
    return schedule.isScheduledNow || isRoomOccupiedByMe(room);
  };

  const setSelectedBuilding = (building: BuildingId) => {
    const meta = BUILDINGS.find((b) => b.id === building) ?? BUILDINGS[0];
    setState((prev) => ({
      ...prev,
      selectedBuilding: building,
      selectedFloor: meta.floors.includes(prev.selectedFloor)
        ? prev.selectedFloor
        : meta.floors[0],
    }));
  };

  const setSelectedFloor = (floor: number) => {
    setState((prev) => ({ ...prev, selectedFloor: floor }));
  };

  const setSearchQuery = (searchQuery: string) => {
    setState((prev) => ({ ...prev, searchQuery }));
  };

  const setFilters = (filters: RoomFilters) => {
    setState((prev) => ({ ...prev, filters }));
  };

  const clearFilters = () => {
    setState((prev) => ({
      ...prev,
      filters: DEFAULT_FILTERS,
      searchQuery: '',
    }));
  };

  const toggleBuildingFilter = (building: BuildingId) => {
    setState((prev) => {
      const exists = prev.filters.buildings.includes(building);
      return {
        ...prev,
        filters: {
          ...prev.filters,
          buildings: exists
            ? prev.filters.buildings.filter((b) => b !== building)
            : [...prev.filters.buildings, building],
        },
      };
    });
  };

  const toggleFloorFilter = (floor: number) => {
    setState((prev) => {
      const exists = prev.filters.floors.includes(floor);
      return {
        ...prev,
        filters: {
          ...prev.filters,
          floors: exists
            ? prev.filters.floors.filter((f) => f !== floor)
            : [...prev.filters.floors, floor],
        },
      };
    });
  };

  const toggleFacilityFilter = (facility: Facility) => {
    setState((prev) => {
      const exists = prev.filters.facilities.includes(facility);
      return {
        ...prev,
        filters: {
          ...prev.filters,
          facilities: exists
            ? prev.filters.facilities.filter((f) => f !== facility)
            : [...prev.filters.facilities, facility],
        },
      };
    });
  };

  const login = (email: string) => {
    const normalized = email.trim().toLowerCase();
    const displayName =
      normalized === 'rakajames@students.unnes.ac.id'
        ? 'Raka James'
        : formatDisplayNameFromEmail(normalized);
    setState((prev) => ({
      ...prev,
      user: {
        username: normalized.split('@')[0] || 'mahasiswa',
        displayName,
        email: normalized,
      },
    }));
    navigate('beranda', { resetStack: true });
    showToast(`Selamat datang kembali, ${displayName}!`, 'success');
  };

  const loginWithUnnesId = () => {
    setState((prev) => ({
      ...prev,
      user: {
        username: 'rakajames',
        displayName: 'Raka James',
        email: 'rakajames@students.unnes.ac.id',
      },
    }));
    navigate('beranda', { resetStack: true });
    showToast('Masuk sebagai Raka James (UNNES-ID)', 'success');
  };

  const startRegistration = (username: string, email: string, password: string) => {
    setPendingRegistration({
      username: username.trim(),
      email: email.trim().toLowerCase(),
      password,
    });
    navigate('otp');
  };

  const completeOtpVerification = () => {
    if (!pendingRegistration) {
      loginWithUnnesId();
      return;
    }
    const displayName =
      pendingRegistration.username || formatDisplayNameFromEmail(pendingRegistration.email);
    setState((prev) => ({
      ...prev,
      user: {
        username: pendingRegistration.username,
        displayName,
        email: pendingRegistration.email,
      },
    }));
    setPendingRegistration(null);
    navigate('beranda', { resetStack: true });
    showToast(`Akun ${displayName} berhasil diverifikasi!`, 'success');
  };

  const logout = () => {
    setState((prev) => ({ ...prev, user: null }));
    navigate('login', { resetStack: true });
    showToast('Kamu berhasil keluar dari akun.', 'info');
  };

  const checkInRoom = (roomId: string): boolean => {
    const room = rooms.find((r) => r.id === roomId);
    if (!room) return false;

    if (state.activeCheckIn) {
      if (state.activeCheckIn.roomId === roomId) {
        showToast(`Kamu sudah check-in di ${room.name}.`, 'info');
        return false;
      }
      showToast(
        `Akhiri check-in aktif di ${state.activeCheckIn.roomName} dulu lewat menu Riwayat.`,
        'error'
      );
      return false;
    }

    const scheduleStatus = getRoomScheduleStatus(room.id, effectiveNow);
    if (scheduleStatus.isScheduledNow) {
      const activeExam = scheduleStatus.activeSchedules[0];
      showToast(
        `${room.name} sedang dipakai UAS ${activeExam.mataKuliah} (${activeExam.startTime}-${activeExam.endTime}).`,
        'error'
      );
      return false;
    }

    const start = effectiveNow;
    const end = new Date(start.getTime() + 60 * 60 * 1000);
    const record: CheckInRecord = {
      id: `chk-${Date.now()}`,
      roomId: room.id,
      roomName: room.name,
      building: room.building,
      floor: room.floor,
      startTime: formatTime(start),
      endTime: formatTime(end),
      dateLabel: 'Hari ini',
      status: 'active',
    };

    setState((prev) => ({
      ...prev,
      activeCheckIn: record,
      notifications: prev.notificationsEnabled
        ? [
            {
              id: `notif-${Date.now()}`,
              title: `Check-in ${room.name} Berhasil`,
              body: `Ruang ditandai sedang digunakan (${record.startTime} - ${record.endTime}).`,
              timeLabel: 'Baru saja',
              read: false,
            },
            ...prev.notifications,
          ]
        : prev.notifications,
    }));

    showToast(`Berhasil check-in di ${room.name}!`, 'success');
    return true;
  };

  const checkOutActiveRoom = () => {
    if (!state.activeCheckIn) return;
    const finished: CheckInRecord = {
      ...state.activeCheckIn,
      endTime: formatTime(effectiveNow),
      status: 'completed',
    };
    setState((prev) => ({
      ...prev,
      activeCheckIn: null,
      checkInHistory: [finished, ...prev.checkInHistory],
    }));
    showToast(`Check-out dari ${finished.roomName} selesai.`, 'success');
  };

  const toggleFavorite = (roomId: string) => {
    const room = rooms.find((r) => r.id === roomId);
    setState((prev) => {
      const exists = prev.favorites.includes(roomId);
      const next = exists
        ? prev.favorites.filter((id) => id !== roomId)
        : [roomId, ...prev.favorites];
      return { ...prev, favorites: next };
    });
    if (room) {
      const willAdd = !state.favorites.includes(roomId);
      showToast(
        willAdd ? `${room.name} ditambahkan ke favorit` : `${room.name} dihapus dari favorit`,
        'info'
      );
    }
  };

  const addReport = (title: string, comment: string, imageDataUrl?: string) => {
    const newItem: ReportItem = {
      id: `rep-${Date.now()}`,
      title: title.trim(),
      comment: comment.trim(),
      imageDataUrl,
      createdAt: 'Baru saja',
    };
    setState((prev) => ({
      ...prev,
      reports: [newItem, ...prev.reports],
    }));
    showToast('Laporan berhasil dikirim. Terima kasih!', 'success');
  };

  const deleteReport = (reportId: string) => {
    setState((prev) => ({
      ...prev,
      reports: prev.reports.filter((r) => r.id !== reportId),
    }));
    showToast('Laporan dihapus.', 'info');
  };

  const toggleNotifications = () => {
    setState((prev) => ({
      ...prev,
      notificationsEnabled: !prev.notificationsEnabled,
    }));
    showToast(
      state.notificationsEnabled ? 'Notifikasi dimatikan' : 'Notifikasi diaktifkan',
      'info'
    );
  };

  const markNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const setAppRating = (stars: number) => {
    setState((prev) => ({ ...prev, appRating: stars }));
    showToast(`Terima kasih atas penilaian ${stars} bintangnya!`, 'success');
  };

  const dismissSplash = () => {
    setShowSplash(false);
  };

  const completeOnboarding = () => {
    setState((prev) => ({ ...prev, hasSeenOnboarding: true }));
    navigate(state.user ? 'beranda' : 'login', { resetStack: true });
  };

  const replaySplash = () => {
    setShowSplash(true);
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_PERSISTED);
    setPendingRegistration(null);
    setSimulatedDateTime(null);
    notifiedWarningKeysRef.current.clear();
    setActiveScheduleWarning(null);
    setNavDirection('none');
    setRouteStack(['onboarding']);
    setShowSplash(true);
    showToast('Data demo dikembalikan ke awal.', 'info');
  };

  const unreadNotificationCount = state.notificationsEnabled
    ? state.notifications.filter((n) => !n.read).length
    : 0;

  return (
    <AppContext.Provider
      value={{
        route,
        navDirection,
        showSplash,
        activeTab,
        selectedRoomId,
        selectedRoom,
        rooms,
        hasSeenOnboarding: state.hasSeenOnboarding,
        user: state.user,
        pendingRegistration,
        favorites: state.favorites,
        activeCheckIn: state.activeCheckIn,
        checkInHistory: state.checkInHistory,
        reports: state.reports,
        notificationsEnabled: state.notificationsEnabled,
        notifications: state.notifications,
        unreadNotificationCount,
        appRating: state.appRating,
        selectedBuilding: state.selectedBuilding,
        selectedFloor: state.selectedFloor,
        filters: state.filters,
        searchQuery: state.searchQuery,
        toast,
        activeScheduleWarning,
        dismissActiveScheduleWarning,
        effectiveNow,
        simulatedDateTime,
        isSimulated,
        setSimulatedDateTime,
        getRoomStatus,
        isRoomOccupied,
        isRoomOccupiedByMe,
        navigate,
        goBack,
        openRoomDetail,
        setSelectedBuilding,
        setSelectedFloor,
        setSearchQuery,
        setFilters,
        clearFilters,
        toggleBuildingFilter,
        toggleFloorFilter,
        toggleFacilityFilter,
        login,
        loginWithUnnesId,
        startRegistration,
        completeOtpVerification,
        logout,
        checkInRoom,
        checkOutActiveRoom,
        toggleFavorite,
        addReport,
        deleteReport,
        toggleNotifications,
        markNotificationsRead,
        setAppRating,
        showToast,
        completeOnboarding,
        dismissSplash,
        replaySplash,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
