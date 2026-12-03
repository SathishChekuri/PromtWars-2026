/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AppRoute } from './types/careeros';
import { ToastProvider } from './context/ToastContext';
import { CareerOSProvider } from './context/CareerOSContext';
import { AppShell } from './components/AppShell';
import { AuthModal } from './components/AuthModal';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { LearnPage } from './pages/LearnPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { OpportunitiesPage } from './pages/OpportunitiesPage';
import { IdentityPage } from './pages/IdentityPage';
import { JobsPage } from './pages/JobsPage';
import { AgentPage } from './pages/AgentPage';

const PATH_TO_ROUTE: Record<string, AppRoute> = {
  '/': 'landing',
  '/dashboard': 'dashboard',
  '/discover': 'discover',
  '/roadmap': 'roadmap',
  '/learn': 'learn',
  '/projects': 'projects',
  '/opportunities': 'opportunities',
  '/identity': 'identity',
  '/jobs': 'jobs',
  '/agent': 'agent',
};

const ROUTE_TO_PATH: Record<AppRoute, string> = {
  landing: '/',
  dashboard: '/dashboard',
  discover: '/discover',
  roadmap: '/roadmap',
  learn: '/learn',
  projects: '/projects',
  opportunities: '/opportunities',
  identity: '/identity',
  jobs: '/jobs',
  agent: '/agent',
};

function getInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return 'landing';
  const pathname = window.location.pathname.toLowerCase();
  return PATH_TO_ROUTE[pathname] ?? 'landing';
}

function CareerOSRouter() {
  const [route, setRoute] = useState<AppRoute>(getInitialRoute);
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setRoute(getInitialRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextRoute: AppRoute) => {
    setRoute(nextRoute);
    const nextPath = ROUTE_TO_PATH[nextRoute];
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {route === 'landing' ? (
        <LandingPage onNavigate={navigate} onOpenAuth={() => setAuthOpen(true)} />
      ) : (
        <AppShell
          currentRoute={route}
          onNavigate={navigate}
          onOpenAuth={() => setAuthOpen(true)}
        >
          {route === 'dashboard' && <DashboardPage onNavigate={navigate} />}
          {route === 'discover' && <DiscoverPage onNavigate={navigate} />}
          {route === 'roadmap' && <RoadmapPage />}
          {route === 'learn' && <LearnPage />}
          {route === 'projects' && <ProjectsPage />}
          {route === 'opportunities' && <OpportunitiesPage />}
          {route === 'identity' && <IdentityPage />}
          {route === 'jobs' && <JobsPage />}
          {route === 'agent' && <AgentPage onNavigate={navigate} />}
        </AppShell>
      )}

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={() => navigate('dashboard')}
      />
    </>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <CareerOSProvider>
        <CareerOSRouter />
      </CareerOSProvider>
    </ToastProvider>
  );
}
