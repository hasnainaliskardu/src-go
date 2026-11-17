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
  ShieldAlert,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { BrandLogo } from '../components/common/BrandLogo';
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
    isFirebaseAdmin,
    isAuthenticated,
    adminEmail,
    authorizedAdmins,
    loginAdmin,
    loginWithGoogle,
    logoutAdmin,
    changeAdminPassword,
    inviteAdminEmail,
    revokeAdminEmail,
    updateCompanyInfo,
    updateHeroConfig,
    updateSections,
    updateSeo,
    updateDivisions,
    addProperty,
    updateProperty,
    deleteProperty,
    addProject,
    updateProject,
    deleteProject,
    updateBookingStatus,
    deleteBooking,
    importSiteBackup,
  } = useSiteData();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Login Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showOwnerGate, setShowOwnerGate] = useState(false);
  const [ownerVerifyEmail, setOwnerVerifyEmail] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const logoUrl = siteData.companyInfo.logoUrl;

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

  const handleOwnerCloudVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);
    const res = await loginWithGoogle(ownerVerifyEmail);
    setIsLoggingIn(false);
    if (!res.ok) {
      setLoginError(res.error || 'Owner verification failed.');
    }
  };

  // Unauthenticated View: Restricted Corporate Admin Portal
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#fafafa] text-[#121212] flex flex-col justify-between p-4 sm:p-8 font-sans">
        <div className="max-w-[1400px] w-full mx-auto flex items-center justify-between">
          <button
            onClick={() => onNavigate('/')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <BrandLogo
              src={logoUrl}
              alt={siteData.companyInfo.fullName || 'SRS & Co (Pvt) Ltd'}
              className="h-12 sm:h-14 w-auto max-w-[180px] object-contain"
            />
            <span className="hidden sm:inline-block text-[10px] font-bold tracking-widest text-[#717171] uppercase border-l border-neutral-200 pl-3">
              Restricted Admin Portal
            </span>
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
              <span className="px-3 py-1 rounded-full bg-[#CBCEED] text-[#121212] text-[10px] font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5">
                <ShieldAlert className="w-3 h-3" />
                <span>Authorized Personnel Only</span>
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#121212] tracking-tight">
                SRS Corporate Admin
              </h1>
              <p className="text-xs text-[#717171]">
                Restricted access for verified SRS &amp; Co (Pvt) Ltd owners and authorized company executives.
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
                  Corporate / Admin Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#717171] absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="Enter authorized email"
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
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-200 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full py-3.5 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer transition-colors disabled:opacity-60"
              >
                {isLoggingIn ? 'Verifying...' : 'Sign In to Dashboard'}
              </button>
            </form>

            {/* Secondary Owner/Team Cloud Verification (strict email match required) */}
            <div className="pt-3 border-t border-neutral-100">
              {!showOwnerGate ? (
                <button
                  type="button"
                  onClick={() => {
                    setLoginError(null);
                    setShowOwnerGate(true);
                  }}
                  className="w-full text-center text-[11px] font-bold text-[#717171] hover:text-[#121212] underline cursor-pointer"
                >
                  Owner / Invited Team Cloud Verification →
                </button>
              ) : (
                <form onSubmit={handleOwnerCloudVerify} className="space-y-3 pt-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold text-[#121212]">
                      Owner &amp; Team Allowlist Verification
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowOwnerGate(false)}
                      className="text-[11px] font-semibold text-[#717171] hover:text-[#121212] cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                  <p className="text-[11px] text-[#717171]">
                    Enter your pre-authorized owner or staff Google email before verifying identity. Unauthorized accounts are automatically blocked.
                  </p>
                  <input
                    type="email"
                    required
                    value={ownerVerifyEmail}
                    onChange={(e) => setOwnerVerifyEmail(e.target.value)}
                    placeholder="Authorized owner / staff email"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                  />
                  <button
                    type="submit"
                    disabled={isLoggingIn}
                    className="w-full py-2.5 px-4 rounded-full border border-[#121212] bg-neutral-50 hover:bg-[#CBCEED]/40 text-[#121212] text-xs font-extrabold cursor-pointer transition-colors disabled:opacity-60"
                  >
                    {isLoggingIn ? 'Checking Authorization...' : 'Verify Identity & Sync'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="text-center text-[11px] text-[#717171]">
          {siteData.companyInfo.fullName || 'SRS & Co (Pvt) Ltd'} · srspakistan.com · Protected Management Console
        </div>
      </div>
    );
  }

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'hero', label: 'Hero & Media', icon: ImageIcon, badge: siteData.hero.slides.length },
    { id: 'properties', label: 'Properties', icon: Building, badge: siteData.properties.length },
    { id: 'projects', label: 'Projects & Divisions', icon: Layers, badge: siteData.projects.length },
    { id: 'sections', label: 'All Pages & Logo', icon: FileText },
    { id: 'bookings', label: 'Calls & Bookings', icon: CalendarCheck, badge: bookings.length },
    { id: 'settings', label: 'SEO & Security', icon: Settings },
  ];

  const pendingCount = bookings.filter((b) => b.status === 'Pending').length;
  const activeTabLabel = navItems.find((n) => n.id === activeTab)?.label || 'Overview';

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#121212] flex font-sans">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-neutral-200 flex-col justify-between sticky top-0 h-screen shrink-0">
        <div className="p-5 space-y-6">
          {/* Brand Lockup */}
          <div className="flex items-center gap-3 px-2">
            <BrandLogo
              src={logoUrl}
              alt={siteData.companyInfo.fullName || 'SRS & Co (Pvt) Ltd'}
              className="h-12 w-auto max-w-[140px] object-contain"
            />
            <span className="text-[9px] font-bold tracking-widest text-[#717171] uppercase leading-tight">
              CMS
              <br />
              Admin
            </span>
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
                <BrandLogo
                  src={logoUrl}
                  alt={siteData.companyInfo.fullName || 'SRS & Co (Pvt) Ltd'}
                  className="h-11 w-auto max-w-[150px] object-contain"
                />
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
            <span
              className={`hidden sm:inline-block text-[11px] font-bold px-3 py-1 rounded-full ${
                isFirebaseAdmin
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-neutral-100 text-[#717171]'
              }`}
            >
              {isFirebaseAdmin
                ? 'Firebase Cloud Live'
                : backendMode === 'server'
                ? 'Server Database Synced'
                : backendMode === 'firebase'
                ? 'Authorized Session (Owner Cloud Sync Inactive)'
                : 'Local Admin Mode'}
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
              isFirebaseAdmin={isFirebaseAdmin}
              authorizedAdmins={authorizedAdmins}
              onChangePassword={changeAdminPassword}
              onSaveSeo={updateSeo}
              onInviteAdmin={inviteAdminEmail}
              onRevokeAdmin={revokeAdminEmail}
              onImportBackup={importSiteBackup}
            />
          )}
        </main>
      </div>
    </div>
  );
};
