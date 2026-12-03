import React, { useState } from 'react';
import {
  LayoutDashboard,
  Compass,
  Map,
  BookOpen,
  FolderKanban,
  Trophy,
  FileUser,
  Briefcase,
  Bot,
  Menu,
  X,
  RotateCcw,
  LogOut,
  ChevronRight,
} from 'lucide-react';
import { AppRoute } from '../types/careeros';
import { useCareerOS } from '../context/CareerOSContext';
import { useToast } from '../context/ToastContext';

interface AppShellProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onOpenAuth: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { route: AppRoute; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { route: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { route: 'discover', label: 'Discover', icon: Compass },
  { route: 'roadmap', label: 'Roadmap', icon: Map },
  { route: 'learn', label: 'Learn & Upskill', icon: BookOpen },
  { route: 'projects', label: 'Build & Showcase', icon: FolderKanban },
  { route: 'opportunities', label: 'Opportunities', icon: Trophy },
  { route: 'identity', label: 'Identity & Resume', icon: FileUser },
  { route: 'jobs', label: 'Internships & Jobs', icon: Briefcase },
  { route: 'agent', label: 'AI Career Agent', icon: Bot },
];

export function AppShell({ currentRoute, onNavigate, onOpenAuth, children }: AppShellProps) {
  const { state, metrics, signOutDemo, resetDemoWorkspace } = useCareerOS();
  const { showToast } = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const activeNav = NAV_ITEMS.find((item) => item.route === currentRoute);

  const handleNavClick = (route: AppRoute) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  const handleReset = () => {
    resetDemoWorkspace();
    showToast('Workspace reset', 'Restored default CareerOS demo state.', 'info');
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0B0F1A] border-r border-white/[0.08]">
      <div className="flex h-16 items-center justify-between px-5 border-b border-white/[0.08]">
        <button
          type="button"
          onClick={() => handleNavClick('landing')}
          className="font-display text-lg font-bold tracking-tight text-white hover:text-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
        >
          CareerOS
        </button>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white"
          aria-label="Close navigation"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="px-4 py-4 border-b border-white/[0.06]">
        <p className="text-xs text-slate-400 truncate">{state.profile.targetRole}</p>
        <div className="mt-2 flex items-center justify-between text-xs">
          <span className="text-slate-300 font-medium">Readiness</span>
          <span className="font-mono tabular-nums text-[#22D3EE]">{metrics.readinessScore}%</span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] transition-all duration-300"
            style={{ width: `${metrics.readinessScore}%` }}
          />
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Workspace modules">
        {NAV_ITEMS.map(({ route, label, icon: Icon }) => {
          const isActive = currentRoute === route;
          return (
            <button
              key={route}
              type="button"
              onClick={() => handleNavClick(route)}
              className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-[#8B5CF6]/15 text-white border border-[#8B5CF6]/30'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.04] border border-transparent'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#8B5CF6]' : 'text-slate-400'}`} />
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </nav>

      <div className="border-t border-white/[0.08] p-4 space-y-3">
        <div className="flex items-center gap-3">
          {!avatarError ? (
            <img
              src={state.profile.avatarUrl}
              alt={state.profile.name}
              referrerPolicy="no-referrer"
              onError={() => setAvatarError(true)}
              className="h-9 w-9 rounded-full object-cover border border-white/10 shrink-0"
            />
          ) : (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#6366F1]/25 text-xs font-semibold text-white border border-white/10">
              {state.profile.name
                .split(' ')
                .map((p) => p[0])
                .join('')
                .slice(0, 2)}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white">{state.profile.name}</p>
            <p className="truncate text-xs text-slate-400">{state.profile.university}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/[0.06] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo
          </button>
          {state.profile.signedIn ? (
            <button
              type="button"
              onClick={() => {
                signOutDemo();
                showToast('Signed out', 'Returned to guest preview mode.', 'info');
              }}
              className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] p-1.5 text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center justify-center rounded-lg bg-[#8B5CF6]/20 border border-[#8B5CF6]/30 px-2.5 py-1.5 text-xs font-medium text-[#C4B5FD] hover:bg-[#8B5CF6]/30 transition-colors whitespace-nowrap"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#080B14] text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[260px] shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-[268px] max-w-[85vw] h-full">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 border-b border-white/[0.08] bg-[#080B14]/90 backdrop-blur-md px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden rounded-lg border border-white/10 p-2 text-slate-300 hover:bg-white/5 hover:text-white"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <button
                type="button"
                onClick={() => handleNavClick('dashboard')}
                className="text-slate-400 hover:text-white transition-colors whitespace-nowrap"
              >
                CareerOS
              </button>
              <ChevronRight className="h-3.5 w-3.5 text-slate-600 shrink-0" />
              <span className="font-medium text-white truncate">
                {activeNav?.label ?? 'Workspace'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('agent')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#7C3AED] transition-colors whitespace-nowrap shrink-0"
            >
              <Bot className="h-3.5 w-3.5" />
              Ask AI Agent
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-[1360px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
