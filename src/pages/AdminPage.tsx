import React, { useState } from 'react';
import {
  LayoutDashboard,
  Image as ImageIcon,
  Building,
  Layers,
  FileText,
  CalendarCheck,
  Settings,
  ArrowUpRight,
  LogOut,
  Lock,
  Mail,
  Menu,
  X,
  Plus,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { HeroMediaTab } from '../components/admin/HeroMediaTab';
import { PropertiesTab } from '../components/admin/PropertiesTab';
import { ProjectsTab } from '../components/admin/ProjectsTab';
import { SectionsCompanyTab } from '../components/admin/SectionsCompanyTab';
import { BookingsTab } from '../components/admin/BookingsTab';
import { SettingsTab } from '../components/admin/SettingsTab';

type AdminTab =
  | 'overview'
  | 'hero'
  | 'properties'
  | 'projects'
  | 'sections'
  | 'bookings'
  | 'settings';

interface AdminPageProps {
  onNavigate: (path: string) => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ onNavigate }) => {
  const {
    siteData,
    bookings,
    backendMode,
    isAuthenticated,
    adminEmail,
    loginAdmin,
    logoutAdmin,
    changeAdminPassword,
    updateCompanyInfo,
    updateHeroConfig,
    updateSections,
    updateDivisions,
    addProperty,
    updateProperty,
    deleteProperty,
    addProject,
    updateProject,
    deleteProject,
    updateBookingStatus,
    deleteBooking,
    resetToDefaults,
    importSiteBackup,
  } = useSiteData();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Login Form State
  const [loginEmail, setLoginEmail] = useState('admin@srs-group.com');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);
    const res = await loginAdmin(loginEmail, loginPassword);
    setIsLoggingIn(false);
    if (!res.ok) {
      setLoginError(res.error || 'Authentication failed.');
    }
  };

  // Unauthenticated View: Corporate Admin Login Gate
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#fafafa] text-[#121212] flex flex-col justify-between p-4 sm:p-8 font-sans">
        <div className="max-w-[1400px] w-full mx-auto flex items-center justify-between">
          <button
            onClick={() => onNavigate('/')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-[#121212] flex items-center justify-center text-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                className="w-4 h-4 text-white"
              >
                <polygon points="12 2 2 8.5 2 15.5 12 22 22 15.5 22 8.5 12 2" />
                <line x1="12" y1="22" x2="12" y2="15.5" />
                <polyline points="22 8.5 12 15.5 2 8.5" />
                <line x1="12" y1="2" x2="12" y2="8.5" />
              </svg>
            </div>
            <div className="text-left">
              <span className="text-lg font-extrabold tracking-tight text-[#121212] block leading-none">
                SRS
              </span>
              <span className="text-[9px] font-bold tracking-widest text-[#717171] uppercase">
                CMS Admin Portal
              </span>
            </div>
          </button>

          <button
            onClick={() => onNavigate('/')}
            className="px-5 py-2 rounded-full border border-neutral-300 bg-white hover:border-[#121212] text-xs font-bold text-[#121212] cursor-pointer"
          >
            ← Return to Website
          </button>
        </div>

        <div className="max-w-md w-full mx-auto my-auto py-8">
          <div className="bg-white rounded-[28px] border border-neutral-200 p-8 sm:p-10 shadow-sm space-y-6">
            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-[#CBCEED] text-[#121212] text-[10px] font-extrabold uppercase tracking-wider inline-block">
                Marketing & Operations CMS
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#121212] tracking-tight">
                Sign in to SRS Admin
              </h1>
              <p className="text-xs text-[#717171]">
                Manage properties, construction projects, hero slides, corporate copy, and booked calls.
              </p>
            </div>

            {loginError && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700">
                {loginError}
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1.5">
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#717171] absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-200 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#717171] absolute left-3.5 top-3" />
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-200 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full py-3.5 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer transition-colors disabled:opacity-60"
              >
                {isLoggingIn ? 'Signing In...' : 'Sign In to Dashboard'}
              </button>
            </form>

            {/* Default Team Credentials Box */}
            <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#121212]">Default Team Access</span>
                <button
                  type="button"
                  onClick={() => {
                    setLoginEmail('admin@srs-group.com');
                    setLoginPassword('SRS@Admin2025');
                  }}
                  className="text-[11px] font-bold underline text-[#121212] cursor-pointer"
                >
                  Auto-fill
                </button>
              </div>
              <div className="text-[11px] text-[#717171] font-mono space-y-0.5">
                <p>Email: admin@srs-group.com</p>
                <p>Pass: SRS@Admin2025</p>
              </div>
              <p className="text-[10px] text-[#717171]">
                You can change the password anytime inside Settings & Security.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center text-[11px] text-[#717171]">
          SRS Co. Private Limited · Content Management System
        </div>
      </div>
    );
  }

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'hero', label: 'Hero & Media', icon: ImageIcon, badge: siteData.hero.slides.length },
    { id: 'properties', label: 'Properties', icon: Building, badge: siteData.properties.length },
    { id: 'projects', label: 'Projects & Divisions', icon: Layers, badge: siteData.projects.length },
    { id: 'sections', label: 'Home, About & Contact', icon: FileText },
    { id: 'bookings', label: 'Calls & Bookings', icon: CalendarCheck, badge: bookings.length },
    { id: 'settings', label: 'Settings & Password', icon: Settings },
  ];

  const pendingCount = bookings.filter((b) => b.status === 'Pending').length;
  const activeTabLabel = navItems.find((n) => n.id === activeTab)?.label || 'Overview';

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#121212] flex font-sans">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-neutral-200 flex-col justify-between sticky top-0 h-screen shrink-0">
        <div className="p-5 space-y-6">
          {/* Brand Lockup */}
          <div className="flex items-center gap-2.5 px-2">
            <div className="w-9 h-9 rounded-xl bg-[#121212] flex items-center justify-center text-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                className="w-4 h-4 text-white"
              >
                <polygon points="12 2 2 8.5 2 15.5 12 22 22 15.5 22 8.5 12 2" />
                <line x1="12" y1="22" x2="12" y2="15.5" />
                <polyline points="22 8.5 12 15.5 2 8.5" />
                <line x1="12" y1="2" x2="12" y2="8.5" />
              </svg>
            </div>
            <div>
              <span className="text-base font-extrabold tracking-tight text-[#121212] block leading-none">
                SRS Admin
              </span>
              <span className="text-[10px] font-bold tracking-wider text-[#717171] uppercase">
                CMS Workspace
              </span>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#121212] text-white'
                      : 'text-[#717171] hover:text-[#121212] hover:bg-neutral-100'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full tabular-nums ${
                        isActive ? 'bg-white/20 text-white' : 'bg-neutral-100 text-[#121212]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-neutral-100 space-y-2">
          <div className="px-3 py-2 rounded-xl bg-neutral-50 border border-neutral-100">
            <span className="text-[10px] uppercase font-bold text-[#717171] block">
              Signed In As
            </span>
            <span className="text-xs font-bold text-[#121212] truncate block">{adminEmail}</span>
          </div>
          <button
            onClick={logoutAdmin}
            className="w-full py-2.5 px-3.5 rounded-xl text-xs font-bold text-rose-700 hover:bg-rose-50 flex items-center gap-2 cursor-pointer transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-black/50 backdrop-blur-xs flex">
          <div className="w-72 bg-white h-full p-5 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-lg font-extrabold text-[#121212]">SRS Admin</span>
                <button
                  onClick={() => setMobileNavOpen(false)}
                  className="p-2 rounded-full hover:bg-neutral-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileNavOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold cursor-pointer ${
                        isActive ? 'bg-[#121212] text-white' : 'text-[#717171] hover:bg-neutral-100'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>
            <button
              onClick={logoutAdmin}
              className="w-full py-2.5 px-3.5 rounded-xl text-xs font-bold text-rose-700 hover:bg-rose-50 flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-neutral-200 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-neutral-200 hover:bg-neutral-100 cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="text-xs font-semibold text-[#717171] flex items-center gap-2">
              <span>Admin</span>
              <span>/</span>
              <span className="text-[#121212] font-extrabold">{activeTabLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block text-[11px] font-bold text-[#717171] bg-neutral-100 px-3 py-1 rounded-full">
              {backendMode === 'server' ? 'Server Database Synced' : 'Browser Storage Mode'}
            </span>
            <button
              onClick={() => onNavigate('/')}
              className="px-4 py-2 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <span>View Live Site</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>

        {/* Active Panel Content */}
        <main className="p-4 sm:p-8 max-w-[1320px] w-full mx-auto space-y-6">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Greeting Banner */}
              <div className="rounded-[28px] bg-[#CBCEED] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[#121212]">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#121212]/70">
                    SRS Co. Private Limited · Marketing Control Center
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
                    Manage Properties, Construction & Website Media
                  </h1>
                  <p className="text-xs text-[#121212]/80 mt-1">
                    Any updates you save here immediately go live across all pages of the website.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setActiveTab('properties')}
                    className="px-5 py-2.5 rounded-full bg-[#121212] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Manage Properties</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('hero')}
                    className="px-5 py-2.5 rounded-full bg-white text-[#121212] text-xs font-bold cursor-pointer"
                  >
                    Edit Hero Slides
                  </button>
                </div>
              </div>

              {/* 4 KPI Stat Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <button
                  onClick={() => setActiveTab('properties')}
                  className="text-left bg-white p-5 rounded-2xl border border-neutral-200 hover:border-[#121212] transition-colors cursor-pointer"
                >
                  <span className="text-xs font-bold text-[#717171] block">Listed Properties</span>
                  <span className="text-3xl font-black text-[#121212] mt-2 block tabular-nums">
                    {siteData.properties.length}
                  </span>
                  <span className="text-[11px] text-[#717171] mt-1 block">
                    {siteData.properties.filter((p) => !p.isUpcoming).length} Available ·{' '}
                    {siteData.properties.filter((p) => p.isUpcoming).length} Upcoming
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab('projects')}
                  className="text-left bg-white p-5 rounded-2xl border border-neutral-200 hover:border-[#121212] transition-colors cursor-pointer"
                >
                  <span className="text-xs font-bold text-[#717171] block">Corporate Projects</span>
                  <span className="text-3xl font-black text-[#121212] mt-2 block tabular-nums">
                    {siteData.projects.length}
                  </span>
                  <span className="text-[11px] text-[#717171] mt-1 block">
                    Across {siteData.divisions.length} business divisions
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab('hero')}
                  className="text-left bg-white p-5 rounded-2xl border border-neutral-200 hover:border-[#121212] transition-colors cursor-pointer"
                >
                  <span className="text-xs font-bold text-[#717171] block">Hero Slider Photos</span>
                  <span className="text-3xl font-black text-[#121212] mt-2 block tabular-nums">
                    {siteData.hero.slides.length}
                  </span>
                  <span className="text-[11px] text-[#717171] mt-1 block">
                    Auto-rotating every 4 seconds
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab('bookings')}
                  className="text-left bg-white p-5 rounded-2xl border border-neutral-200 hover:border-[#121212] transition-colors cursor-pointer"
                >
                  <span className="text-xs font-bold text-[#717171] block">Calls & Inquiries</span>
                  <span className="text-3xl font-black text-[#121212] mt-2 block tabular-nums">
                    {bookings.length}
                  </span>
                  <span className="text-[11px] text-[#717171] mt-1 block">
                    {pendingCount} pending follow-up
                  </span>
                </button>
              </div>

              {/* Recent Inquiries Preview */}
              <div className="bg-white rounded-2xl border border-neutral-200 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-extrabold text-[#121212]">
                    Recent Booked Calls & Inquiries
                  </h2>
                  <button
                    onClick={() => setActiveTab('bookings')}
                    className="text-xs font-bold text-[#121212] underline cursor-pointer"
                  >
                    Open Full Inbox →
                  </button>
                </div>

                <div className="divide-y divide-neutral-100">
                  {bookings.slice(0, 5).map((b) => (
                    <div
                      key={b.id}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <span className="font-bold text-[#121212]">{b.fullName}</span>
                        <span className="text-[#717171]"> · {b.department}</span>
                        <p className="text-[#717171] text-[11px] mt-0.5">{b.subject}</p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-[11px] text-[#717171] tabular-nums">
                          {b.preferredDate}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-neutral-100 font-bold text-[#121212] text-[11px]">
                          {b.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'hero' && (
            <HeroMediaTab hero={siteData.hero} onSave={updateHeroConfig} />
          )}

          {activeTab === 'properties' && (
            <PropertiesTab
              properties={siteData.properties}
              onAdd={addProperty}
              onUpdate={updateProperty}
              onDelete={deleteProperty}
            />
          )}

          {activeTab === 'projects' && (
            <ProjectsTab
              projects={siteData.projects}
              divisions={siteData.divisions}
              onAddProject={addProject}
              onUpdateProject={updateProject}
              onDeleteProject={deleteProject}
              onUpdateDivisions={updateDivisions}
            />
          )}

          {activeTab === 'sections' && (
            <SectionsCompanyTab
              sections={siteData.sections}
              companyInfo={siteData.companyInfo}
              onSaveSections={updateSections}
              onSaveCompanyInfo={updateCompanyInfo}
            />
          )}

          {activeTab === 'bookings' && (
            <BookingsTab
              bookings={bookings}
              onUpdateStatus={updateBookingStatus}
              onDelete={deleteBooking}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsTab
              adminEmail={adminEmail}
              siteData={siteData}
              onChangePassword={changeAdminPassword}
              onResetDefaults={resetToDefaults}
              onImportBackup={importSiteBackup}
            />
          )}
        </main>
      </div>
    </div>
  );
};
