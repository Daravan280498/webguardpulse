import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Accessibility,
  Activity,
  FileBarChart2,
  Globe,
  History,
  Image as ImageIcon,
  LayoutDashboard,
  Link2Off,
  LogOut,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
  Bell,
  Users,
   FileSearch,
   Plug,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BRANDING } from '../config/branding';
import { AiAuditCopilot } from '../components/AiAuditCopilot';

const NAV_ITEMS = [
  { label: 'Overview', path: '/dashboard', icon: LayoutDashboard, end: true },
  { label: 'Website Audit', path: '/dashboard/audit', icon: Globe },
  { label: 'SEO Analysis', path: '/dashboard/seo', icon: Sparkles },
  { label: 'Performance', path: '/dashboard/performance', icon: Zap },
  { label: 'Broken Links', path: '/dashboard/broken-links', icon: Link2Off },
  { label: 'Technical SEO', path: '/dashboard/technical-seo', icon: ShieldCheck },
  { label: 'Accessibility', path: '/dashboard/accessibility', icon: Accessibility },
  { label: 'Image Optimizer', path: '/dashboard/images', icon: ImageIcon },
  { label: 'Audit History', path: '/dashboard/history', icon: History },
  { label: 'Reports', path: '/dashboard/reports', icon: FileBarChart2 },
  { label: 'Settings', path: '/dashboard/settings', icon: Settings },
  { label: 'Alerts', path: '/dashboard/alerts', icon: Bell },
  { label: 'Competitors', path: '/dashboard/competitors', icon: Users },
  { label: 'Content Explorer', path: '/dashboard/content-explorer', icon: FileSearch },
  { label: 'Integrations', path: '/dashboard/integrations', icon: Plug }
];

export const DashboardLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState('');

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickSearch.trim()) return;
    navigate(`/dashboard/history?q=${encodeURIComponent(quickSearch.trim())}`);
    setQuickSearch('');
  };

  const initials = (user?.fullName || 'WP')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="h-screen w-full overflow-hidden flex bg-slate-50 text-slate-900">
      {/* Mobile Sidebar Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/50 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Left Sticky Full-Height Sidebar with Independent Scroll */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 shrink-0 bg-[#0F172A] text-slate-300 flex flex-col h-screen sticky top-0 overflow-y-auto overflow-x-hidden transition-transform duration-200 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-slate-800 shrink-0">
          <Link to="/dashboard" className="flex items-center gap-2.5 text-white font-bold text-lg tracking-tight">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-sm">
              <Activity className="h-4 w-4 text-white" />
            </div>
            <span>{BRANDING.appName}</span>
          </Link>

          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Worker Status Card */}
        <div className="p-4 border-t border-slate-800 shrink-0">
          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-200">Audit Engine</span>
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Ready
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1 truncate">
              Crawler, Lighthouse &amp; Axe Worker
            </p>
          </div>
        </div>
      </aside>

      {/* Right-Side Independent Screen Viewport (Vertical Scroll Only, Zero Horizontal Scroll) */}
      <div className="flex-1 min-w-0 h-screen flex flex-col overflow-y-auto overflow-x-hidden">
        {/* Sticky Top Header inside Right Panel */}
        <header className="sticky top-0 z-20 h-16 shrink-0 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>

            <form onSubmit={handleQuickSearch} className="relative w-full max-w-md hidden sm:block">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                placeholder="Search audited domains, URLs, or reports..."
                className="w-full pl-10 pr-4 py-2 bg-slate-100/80 border border-transparent focus:border-blue-500 focus:bg-white rounded-xl text-xs outline-none transition-all"
              />
            </form>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/dashboard/settings"
              className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
              title="Settings"
            >
              <Settings className="h-4 w-4" />
            </Link>

            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-white text-xs font-bold flex items-center justify-center">
                {initials}
              </div>
              <div className="hidden md:block leading-tight">
                <div className="text-xs font-semibold text-slate-900">{user?.fullName || 'Workspace User'}</div>
                <div className="text-[11px] text-slate-500">{user?.companyName || 'SEO Workspace'}</div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="p-2 rounded-xl text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-colors"
              title="Sign Out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Main Content Canvas with Forced Word Wrapping & Max Width Containment */}
        <main className="flex-1 w-full max-w-full min-w-0 p-4 sm:p-6 lg:p-8 break-words [overflow-wrap:anywhere]">
          <Outlet />
          <AiAuditCopilot />
        </main>
      </div>
    </div>
  );
};