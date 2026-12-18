import { useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { MobileShell } from './components/MobileShell';
import { AppProvider, useApp } from './context/AppContext';
import { FavoritesScreen } from './screens/FavoritesScreen';
import { FilterScreen } from './screens/FilterScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LoginScreen } from './screens/LoginScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { RegisterScreen } from './screens/RegisterScreen';
import { ReportsScreen } from './screens/ReportsScreen';
import { RoomDetailScreen } from './screens/RoomDetailScreen';
import { RoomListScreen } from './screens/RoomListScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { SplashScreen } from './screens/SplashScreen';
import { VerifOtpScreen } from './screens/VerifOtpScreen';
import type { NavDirection, RouteName } from './types';

const ROUTES_WITH_BOTTOM_NAV = new Set<RouteName>([
  'beranda',
  'ruang',
  'riwayat',
  'profil',
  'filter',
  'pengaturan',
  'favorit',
  'laporan',
]);

const TRANSITION_CLASS_BY_DIR: Record<NavDirection, string> = {
  none: '',
  fade: 'animate-route-fade',
  'tab-left': 'animate-tab-left',
  'tab-right': 'animate-tab-right',
  push: 'animate-route-push',
  pop: 'animate-route-pop',
};

function AppRouter() {
  const { route, navDirection, showSplash, dismissSplash } = useApp();
  const [splashExiting, setSplashExiting] = useState(false);

  useEffect(() => {
    if (showSplash) {
      setSplashExiting(false);
    }
  }, [showSplash]);

  const appVisible = !showSplash || splashExiting;
  const hasBlueHeader = (route === 'beranda' || route === 'ruang') && (!showSplash || splashExiting);
  const transitionClass = showSplash ? '' : TRANSITION_CLASS_BY_DIR[navDirection];
  const showBottomNav = ROUTES_WITH_BOTTOM_NAV.has(route);

  return (
    <MobileShell
      backgroundClass={
        route === 'onboarding'
          ? 'bg-gradient-to-b from-[#dfedfa] from-[64.42%] to-[#8fbbe3]'
          : 'bg-gradient-to-b from-[#f4f9fe] from-[52%] to-[#dfedfa]'
      }
      blueStatusBar={hasBlueHeader}
      overlay={
        showSplash ? (
          <SplashScreen
            onStartExit={() => setSplashExiting(true)}
            onComplete={dismissSplash}
          />
        ) : undefined
      }
    >
      <div
        style={{
          transition: 'opacity 520ms ease-out, transform 520ms ease-out',
        }}
        className={`flex-1 min-h-0 flex flex-col ${
          appVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.985]'
        }`}
      >
        <div key={route} className={`flex-1 min-h-0 flex flex-col ${transitionClass}`}>
          {route === 'onboarding' && <OnboardingScreen />}
          {route === 'login' && <LoginScreen />}
          {route === 'register' && <RegisterScreen />}
          {route === 'otp' && <VerifOtpScreen />}
          {route === 'beranda' && <HomeScreen />}
          {route === 'ruang' && <RoomListScreen />}
          {route === 'filter' && <FilterScreen />}
          {route === 'detail' && <RoomDetailScreen />}
          {route === 'riwayat' && <HistoryScreen />}
          {route === 'profil' && <ProfileScreen />}
          {route === 'pengaturan' && <SettingsScreen />}
          {route === 'favorit' && <FavoritesScreen />}
          {route === 'laporan' && <ReportsScreen />}
        </div>

        {showBottomNav && <BottomNav />}
      </div>
    </MobileShell>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
