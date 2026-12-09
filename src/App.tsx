import React, { Suspense, lazy, useEffect, useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { WorkspaceProvider, useWorkspace } from './context/WorkspaceContext';
import { AppShell } from './app/AppShell';
import { ErrorBoundary } from './components/feedback/ErrorBoundary';
import {
  MarketingSkeleton,
  WorkspaceScreenSkeleton,
} from './components/feedback/PageSkeleton';
import { NotFoundPage } from './components/feedback/NotFoundPage';
import { CookieConsentCard } from './components/uiverse/CookieConsentCard';
import { ErrorPage } from './components/system/ErrorPage';
import { OfflineBanner } from './components/system/OfflineBanner';

const AuthPage = lazy(() =>
  import('./app/screens/AuthPage').then((m) => ({ default: m.AuthPage }))
);

const MarketingWebsite = lazy(() =>
  import('./marketing/MarketingWebsite').then((m) => ({ default: m.MarketingWebsite }))
);
const OverviewScreen = lazy(() =>
  import('./app/screens/OverviewScreen').then((m) => ({ default: m.OverviewScreen }))
);
const GrowthGraphScreen = lazy(() =>
  import('./app/screens/GrowthGraphScreen').then((m) => ({ default: m.GrowthGraphScreen }))
);
const CareerScreen = lazy(() =>
  import('./app/screens/CareerScreen').then((m) => ({ default: m.CareerScreen }))
);
const SkillsScreen = lazy(() =>
  import('./app/screens/SkillsScreen').then((m) => ({ default: m.SkillsScreen }))
);
const CommunityScreen = lazy(() =>
  import('./app/community/CommunityScreen').then((m) => ({ default: m.CommunityScreen }))
);
const LearnScreen = lazy(() =>
  import('./app/screens/LearnScreen').then((m) => ({ default: m.LearnScreen }))
);
const MentorScreen = lazy(() =>
  import('./app/screens/MentorScreen').then((m) => ({ default: m.MentorScreen }))
);
const PracticeScreen = lazy(() =>
  import('./app/screens/PracticeScreen').then((m) => ({ default: m.PracticeScreen }))
);
const AssessmentScreen = lazy(() =>
  import('./app/screens/AssessmentScreen').then((m) => ({ default: m.AssessmentScreen }))
);
const ProjectsScreen = lazy(() =>
  import('./app/screens/ProjectsScreen').then((m) => ({ default: m.ProjectsScreen }))
);
const PortfolioScreen = lazy(() =>
  import('./app/screens/PortfolioScreen').then((m) => ({ default: m.PortfolioScreen }))
);
const RoadmapScreen = lazy(() =>
  import('./app/screens/RoadmapScreen').then((m) => ({ default: m.RoadmapScreen }))
);
const AnalyticsScreen = lazy(() =>
  import('./app/screens/AnalyticsScreen').then((m) => ({ default: m.AnalyticsScreen }))
);
const ReferAndEarnScreen = lazy(() =>
  import('./app/screens/ReferAndEarnScreen').then((m) => ({ default: m.ReferAndEarnScreen }))
);
const OfflineLibraryScreen = lazy(() =>
  import('./app/screens/OfflineLibraryScreen').then((m) => ({ default: m.OfflineLibraryScreen }))
);
const SettingsScreen = lazy(() =>
  import('./app/screens/SettingsScreen').then((m) => ({ default: m.SettingsScreen }))
);
const ProfileScreen = lazy(() =>
  import('./app/screens/ProfileScreen').then((m) => ({ default: m.ProfileScreen }))
);
const AdminPortalApp = lazy(() =>
  import('./admin/AdminPortalApp').then((m) => ({ default: m.AdminPortalApp }))
);

const isKnownPath = (pathname: string): boolean => {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return (
    normalized === '/' ||
    normalized === '/index.html' ||
    normalized === '/dashboard' ||
    normalized === '/app' ||
    normalized === '/admin' ||
    normalized.startsWith('/admin/') ||
    normalized === '/login' ||
    normalized === '/signup'
  );
};

const AppRouter: React.FC = () => {
  const {
    mode,
    screen,
    setMode,
    navigateTo,
    openAuth,
    isAuthenticated,
    authTab,
    completeAuth,
    errorCode,
    setErrorCode,
  } = useWorkspace();
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [hash, setHash] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.hash : ''
  );

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const isAdminRoute =
    hash.startsWith('#/admin') ||
    pathname === '/admin' ||
    pathname.startsWith('/admin/');

  useEffect(() => {
    const robotsMeta = document.querySelector('meta[name="robots"]');
    if (robotsMeta) {
      robotsMeta.setAttribute(
        'content',
        mode === 'marketing' && errorCode === null && isKnownPath(pathname)
          ? 'index, follow'
          : 'noindex, nofollow'
      );
    }

    if (errorCode !== null) {
      document.title = `Error ${errorCode} · Prabodha AI`;
      return;
    }
    if (!isKnownPath(pathname)) {
      document.title = 'Page Not Found · Prabodha AI';
      return;
    }
    if (mode === 'auth') {
      document.title = `${authTab === 'signup' ? 'Create Account' : 'Sign In'} · Prabodha AI`;
      window.scrollTo({ top: 0 });
      return;
    }
    if (mode === 'marketing') {
      document.title = 'Prabodha AI — Your growth. Intelligently guided.';
      window.scrollTo({ top: 0 });
    }
  }, [mode, pathname, authTab, errorCode]);

  if (errorCode !== null) {
    return (
      <ErrorPage
        statusCode={errorCode}
        onPrimary={() => {
          setErrorCode(null);
          navigateTo('overview');
        }}
        onSecondary={() => {
          setErrorCode(null);
          setMode('marketing');
        }}
      />
    );
  }

  if (!isKnownPath(pathname)) {
    return (
      <NotFoundPage
        attemptedPath={pathname}
        onGoHome={() => {
          window.history.pushState({}, '', '/');
          setPathname('/');
          setMode('marketing');
        }}
        onOpenWorkspace={() => {
          window.history.pushState({}, '', '/');
          setPathname('/');
          navigateTo('overview');
        }}
      />
    );
  }

  if (isAdminRoute) {
    return (
      <Suspense fallback={<WorkspaceScreenSkeleton />}>
        <AdminPortalApp
          isStudentSessionActive={isAuthenticated}
          onBackToStudentPortal={() => {
            window.history.pushState({}, '', '/');
            setPathname('/');
            window.location.hash = isAuthenticated ? '#/app/overview' : '#/auth/login';
            setHash(window.location.hash);
            if (isAuthenticated) {
              navigateTo('overview');
            } else {
              openAuth('login');
            }
          }}
          onBackToWebsite={() => {
            window.history.pushState({}, '', '/');
            setPathname('/');
            window.location.hash = '';
            setHash('');
            setMode('marketing');
          }}
        />
      </Suspense>
    );
  }

  if (mode === 'auth') {
    return (
      <Suspense fallback={<WorkspaceScreenSkeleton />}>
        <AuthPage
          initialTab={authTab}
          onSuccess={(user) => completeAuth(user)}
          onBackToSite={() => setMode('marketing')}
          onSelectAdminPortal={() => {
            window.location.hash = '#/admin/login';
            setHash('#/admin/login');
          }}
        />
      </Suspense>
    );
  }

  if (mode === 'marketing') {
    return (
      <Suspense fallback={<MarketingSkeleton />}>
        <MarketingWebsite />
      </Suspense>
    );
  }

  const renderScreen = () => {
    switch (screen) {
      case 'overview':
        return <OverviewScreen />;
      case 'growth':
        return <GrowthGraphScreen />;
      case 'career':
        return <CareerScreen />;
      case 'skills':
        return <SkillsScreen />;
      case 'community':
        return <CommunityScreen />;
      case 'learn':
        return <LearnScreen />;
      case 'mentor':
        return <MentorScreen />;
      case 'practice':
        return <PracticeScreen />;
      case 'assessment':
        return <AssessmentScreen />;
      case 'projects':
        return <ProjectsScreen />;
      case 'portfolio':
        return <PortfolioScreen />;
      case 'roadmap':
        return <RoadmapScreen />;
      case 'analytics':
        return <AnalyticsScreen />;
      case 'referrals':
        return <ReferAndEarnScreen />;
      case 'offline-library':
        return <OfflineLibraryScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <OverviewScreen />;
    }
  };

  return (
    <AppShell>
      <Suspense fallback={<WorkspaceScreenSkeleton />}>{renderScreen()}</Suspense>
    </AppShell>
  );
};

export function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <WorkspaceProvider>
          <AppRouter />
          <OfflineBanner />
          <CookieConsentCard />
        </WorkspaceProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
