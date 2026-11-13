import React, { useState, useRef, useEffect } from 'react';
import {
  KeyRound,
  Download,
  Upload,
  Check,
  ShieldCheck,
  Globe,
  ExternalLink,
} from 'lucide-react';
import { SiteContentData, SiteSeoConfig } from '../../types';
import { DEFAULT_SEO_CONFIG } from '../../data/mockData';
import { ImagePickerField } from './ImagePickerField';

interface SettingsTabProps {
  adminEmail: string | null;
  siteData: SiteContentData;
  onChangePassword: (
    currentPassword: string,
    newPassword: string,
    newEmail?: string
  ) => Promise<{ ok: boolean; error?: string }>;
  onSaveSeo: (seo: SiteSeoConfig) => Promise<void>;
  onImportBackup: (jsonString: string) => Promise<{ ok: boolean; error?: string }>;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({
  adminEmail,
  siteData,
  onChangePassword,
  onSaveSeo,
  onImportBackup,
}) => {
  const [emailInput, setEmailInput] = useState(adminEmail || 'admin@srspakistan.com');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwError, setPwError] = useState<string | null>(null);
  const [pwSuccess, setPwSuccess] = useState<string | null>(null);
  const [isUpdatingPw, setIsUpdatingPw] = useState(false);

  const [seoDraft, setSeoDraft] = useState<SiteSeoConfig>(siteData.seo || DEFAULT_SEO_CONFIG);
  const [seoSaved, setSeoSaved] = useState(false);

  const [backupMessage, setBackupMessage] = useState<string | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setSeoDraft(siteData.seo || DEFAULT_SEO_CONFIG);
  }, [siteData.seo]);

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError(null);
    setPwSuccess(null);

    if (newPassword !== confirmPassword) {
      setPwError('New password and confirmation do not match.');
      return;
    }
    if (newPassword.length < 6) {
      setPwError('New password must be at least 6 characters.');
      return;
    }

    setIsUpdatingPw(true);
    const res = await onChangePassword(currentPassword, newPassword, emailInput);
    setIsUpdatingPw(false);

    if (!res.ok) {
      setPwError(res.error || 'Could not update credentials.');
      return;
    }

    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPwSuccess('Admin email and password updated successfully.');
  };

  const handleSaveSeo = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSaveSeo(seoDraft);
    setSeoSaved(true);
    setTimeout(() => setSeoSaved(false), 2500);
  };

  const handleDownloadBackup = () => {
    const json = JSON.stringify(siteData, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.setAttribute('download', `srs-cms-backup-${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setBackupMessage('CMS backup JSON downloaded.');
    setTimeout(() => setBackupMessage(null), 3000);
  };

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = await onImportBackup(text);
    e.target.value = '';
    if (!res.ok) {
      setBackupMessage(res.error || 'Failed to restore backup.');
    } else {
      setBackupMessage('Website content restored cleanly from backup JSON.');
    }
    setTimeout(() => setBackupMessage(null), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Domain & SEO Settings Card */}
      <form
        onSubmit={handleSaveSeo}
        className="bg-white p-6 sm:p-8 rounded-2xl border border-neutral-200 space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#CBCEED] text-[#121212] flex items-center justify-center">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#121212]">
                Domain, Sitemap &amp; SEO Configuration
              </h3>
              <p className="text-xs text-[#717171]">
                Configured for <strong className="text-[#121212]">srspakistan.com</strong> — updates meta title, description, social share image, robots.txt, and sitemap.xml.
              </p>
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shrink-0 self-start sm:self-auto"
          >
            {seoSaved ? <Check className="w-4 h-4 text-[#CBCEED]" /> : <Globe className="w-4 h-4" />}
            <span>{seoSaved ? 'SEO Settings Saved' : 'Save SEO Settings'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">
                  Primary Domain
                </label>
                <input
                  type="text"
                  value={seoDraft.domain}
                  onChange={(e) => setSeoDraft({ ...seoDraft, domain: e.target.value })}
                  placeholder="srspakistan.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-xs font-bold focus:outline-none focus:border-[#121212]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">
                  SEO Page Title
                </label>
                <input
                  type="text"
                  value={seoDraft.siteTitle}
                  onChange={(e) => setSeoDraft({ ...seoDraft, siteTitle: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">
                Meta Description (Google &amp; Social Previews)
              </label>
              <textarea
                rows={3}
                value={seoDraft.metaDescription}
                onChange={(e) => setSeoDraft({ ...seoDraft, metaDescription: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-neutral-100 hover:bg-[#CBCEED] font-bold text-[#121212] inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Inspect sitemap.xml</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="/robots.txt"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-neutral-100 hover:bg-[#CBCEED] font-bold text-[#121212] inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Inspect robots.txt</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ImagePickerField
              label="Social Share / OpenGraph Preview Image"
              value={seoDraft.ogImage}
              onChange={(url) => setSeoDraft({ ...seoDraft, ogImage: url })}
            />
          </div>
        </div>
      </form>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Change Admin Password & Login Email */}
        <form
          onSubmit={handlePasswordSubmit}
          className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-neutral-200 space-y-5"
        >
          <div className="flex items-center gap-3 pb-4 border-b border-neutral-100">
            <div className="w-10 h-10 rounded-xl bg-[#CBCEED] text-[#121212] flex items-center justify-center">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#121212]">
                Admin Credentials &amp; Password Security
              </h3>
              <p className="text-xs text-[#717171]">
                Update the marketing team login email or change your admin dashboard password anytime.
              </p>
            </div>
          </div>

          {pwError && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700">
              {pwError}
            </div>
          )}

          {pwSuccess && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center gap-2">
              <Check className="w-4 h-4" />
              <span>{pwSuccess}</span>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Admin Login Email</label>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-xs font-medium focus:outline-none focus:border-[#121212]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">
                Current Password *
              </label>
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current admin password"
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">
                  New Password (min 6 chars) *
                </label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">
                  Confirm New Password *
                </label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isUpdatingPw}
            className="px-7 py-3 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold flex items-center gap-2 cursor-pointer disabled:opacity-60"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{isUpdatingPw ? 'Updating Security...' : 'Update Admin Password'}</span>
          </button>
        </form>

        {/* Right: Backup / Restore (No Destructive Reset Button) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
              Backup &amp; Migration (Supabase-Ready JSON)
            </h3>
            <p className="text-xs text-[#717171] leading-relaxed">
              Download a complete snapshot of your logo, properties, projects, hero slides, and all website sections anytime, or restore from a saved JSON snapshot.
            </p>

            {backupMessage && (
              <div className="p-3 rounded-xl bg-[#CBCEED]/50 text-xs font-bold text-[#121212]">
                {backupMessage}
              </div>
            )}

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleDownloadBackup}
                className="w-full py-2.5 px-4 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Export CMS Backup (.json)</span>
              </button>

              <button
                type="button"
                onClick={() => importInputRef.current?.click()}
                className="w-full py-2.5 px-4 rounded-full border border-neutral-300 hover:border-[#121212] text-[#121212] text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>Restore From Backup (.json)</span>
              </button>

              <input
                ref={importInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleFileImport}
                className="hidden"
              />
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#CBCEED]/35 border border-[#CBCEED] space-y-2">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#121212]">
              Accidental Reset Protection Active
            </h4>
            <p className="text-xs text-[#121212]/80 leading-relaxed">
              Full-site reset controls are disabled by design so marketing team updates and listings can never be accidentally wiped.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
