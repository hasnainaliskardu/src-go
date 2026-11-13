import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  SiteContentData,
  CompanyInfo,
  SiteHeroConfig,
  HomeSectionsContent,
  BusinessDivision,
  CorporateProject,
  Property,
  MeetingBooking,
} from '../types';
import { DEFAULT_SITE_CONTENT, DEFAULT_SAMPLE_BOOKINGS } from '../data/mockData';

const CMS_STORAGE_KEY = 'srs_cms_data_v1';
const BOOKINGS_STORAGE_KEY = 'srs_bookings_v1';
const ADMIN_TOKEN_KEY = 'srs_admin_token_v1';
const ADMIN_EMAIL_KEY = 'srs_admin_email_v1';
const LOCAL_ADMIN_CREDS_KEY = 'srs_admin_local_creds_v1';

interface LocalAdminCreds {
  email: string;
  password: string;
}

const DEFAULT_LOCAL_CREDS: LocalAdminCreds = {
  email: 'admin@srs-group.com',
  password: 'SRS@Admin2025',
};

interface SiteDataContextValue {
  siteData: SiteContentData;
  bookings: MeetingBooking[];
  isLoading: boolean;
  isSaving: boolean;
  backendMode: 'server' | 'local';
  isAuthenticated: boolean;
  adminEmail: string | null;
  loginAdmin: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logoutAdmin: () => void;
  changeAdminPassword: (
    currentPassword: string,
    newPassword: string,
    newEmail?: string
  ) => Promise<{ ok: boolean; error?: string }>;
  updateCompanyInfo: (companyInfo: CompanyInfo) => Promise<void>;
  updateHeroConfig: (hero: SiteHeroConfig) => Promise<void>;
  updateSections: (sections: HomeSectionsContent) => Promise<void>;
  updateDivisions: (divisions: BusinessDivision[]) => Promise<void>;
  addProperty: (property: Property) => Promise<void>;
  updateProperty: (property: Property) => Promise<void>;
  deleteProperty: (id: string) => Promise<void>;
  addProject: (project: CorporateProject) => Promise<void>;
  updateProject: (project: CorporateProject) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  addBooking: (booking: Omit<MeetingBooking, 'id' | 'createdAt' | 'status'> & Partial<Pick<MeetingBooking, 'id' | 'createdAt' | 'status'>>) => Promise<MeetingBooking>;
  updateBookingStatus: (id: string, status: MeetingBooking['status']) => Promise<void>;
  deleteBooking: (id: string) => Promise<void>;
  refreshBookings: () => Promise<void>;
  resetToDefaults: () => Promise<void>;
  importSiteBackup: (jsonString: string) => Promise<{ ok: boolean; error?: string }>;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

async function safeFetchJson(url: string, options?: RequestInit): Promise<{ ok: boolean; status: number; data: any } | null> {
  try {
    const res = await fetch(url, options);
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return null; // Static hosting returned HTML fallback
    }
    const data = await res.json();
    return { ok: res.ok, status: res.status, data };
  } catch {
    return null;
  }
}

export const SiteDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [siteData, setSiteData] = useState<SiteContentData>(() => {
    try {
      const saved = localStorage.getItem(CMS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<SiteContentData>;
        return {
          ...DEFAULT_SITE_CONTENT,
          ...parsed,
          companyInfo: { ...DEFAULT_SITE_CONTENT.companyInfo, ...(parsed.companyInfo || {}) },
          hero: { ...DEFAULT_SITE_CONTENT.hero, ...(parsed.hero || {}) },
          sections: { ...DEFAULT_SITE_CONTENT.sections, ...(parsed.sections || {}) },
        };
      }
    } catch {
      // Ignore corrupt local cache
    }
    return DEFAULT_SITE_CONTENT;
  });

  const [bookings, setBookings] = useState<MeetingBooking[]>(() => {
    try {
      const saved = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore corrupt local cache
    }
    return DEFAULT_SAMPLE_BOOKINGS;
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [backendMode, setBackendMode] = useState<'server' | 'local'>('local');
  const [adminToken, setAdminToken] = useState<string | null>(() => localStorage.getItem(ADMIN_TOKEN_KEY));
  const [adminEmail, setAdminEmail] = useState<string | null>(() => localStorage.getItem(ADMIN_EMAIL_KEY));

  const isAuthenticated = Boolean(adminToken);

  // Sync CMS & verify session on initial mount
  useEffect(() => {
    let active = true;

    const bootstrap = async () => {
      const cmsRes = await safeFetchJson('/api/cms');
      if (!active) return;

      if (cmsRes && cmsRes.ok && cmsRes.data) {
        setBackendMode('server');
        const merged: SiteContentData = {
          ...DEFAULT_SITE_CONTENT,
          ...cmsRes.data,
          companyInfo: { ...DEFAULT_SITE_CONTENT.companyInfo, ...(cmsRes.data.companyInfo || {}) },
          hero: { ...DEFAULT_SITE_CONTENT.hero, ...(cmsRes.data.hero || {}) },
          sections: { ...DEFAULT_SITE_CONTENT.sections, ...(cmsRes.data.sections || {}) },
        };
        setSiteData(merged);
        try {
          localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(merged));
        } catch {
          // Ignore storage quota warnings
        }

        const storedToken = localStorage.getItem(ADMIN_TOKEN_KEY);
        if (storedToken) {
          const verifyRes = await safeFetchJson('/api/admin/verify', {
            headers: { 'x-admin-token': storedToken },
          });
          if (!active) return;
          if (!verifyRes || !verifyRes.data?.valid) {
            localStorage.removeItem(ADMIN_TOKEN_KEY);
            localStorage.removeItem(ADMIN_EMAIL_KEY);
            setAdminToken(null);
            setAdminEmail(null);
          } else {
            const bookingsRes = await safeFetchJson('/api/bookings', {
              headers: { 'x-admin-token': storedToken },
            });
            if (active && bookingsRes && bookingsRes.ok && Array.isArray(bookingsRes.data)) {
              setBookings(bookingsRes.data);
              localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookingsRes.data));
            }
          }
        }
      } else {
        setBackendMode('local');
      }

      if (active) setIsLoading(false);
    };

    bootstrap();
    return () => {
      active = false;
    };
  }, []);

  const persistCmsData = useCallback(
    async (nextData: SiteContentData) => {
      setSiteData(nextData);
      setIsSaving(true);
      try {
        localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(nextData));
      } catch {
        // Ignore storage quota warnings
      }

      if (backendMode === 'server' && adminToken) {
        await safeFetchJson('/api/cms', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-token': adminToken,
          },
          body: JSON.stringify(nextData),
        });
      }
      setIsSaving(false);
    },
    [backendMode, adminToken]
  );

  const refreshBookings = useCallback(async () => {
    if (backendMode === 'server' && adminToken) {
      const res = await safeFetchJson('/api/bookings', {
        headers: { 'x-admin-token': adminToken },
      });
      if (res && res.ok && Array.isArray(res.data)) {
        setBookings(res.data);
        localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(res.data));
      }
    }
  }, [backendMode, adminToken]);

  const loginAdmin = async (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();

    if (backendMode === 'server') {
      const res = await safeFetchJson('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, password }),
      });

      if (res) {
        if (!res.ok) {
          return { ok: false, error: res.data?.error || 'Invalid credentials.' };
        }
        const token = res.data.token as string;
        const verifiedEmail = res.data.email as string;
        localStorage.setItem(ADMIN_TOKEN_KEY, token);
        localStorage.setItem(ADMIN_EMAIL_KEY, verifiedEmail);
        setAdminToken(token);
        setAdminEmail(verifiedEmail);

        const bookingsRes = await safeFetchJson('/api/bookings', {
          headers: { 'x-admin-token': token },
        });
        if (bookingsRes && bookingsRes.ok && Array.isArray(bookingsRes.data)) {
          setBookings(bookingsRes.data);
          localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookingsRes.data));
        }

        return { ok: true };
      }
    }

    // Static / Local Fallback
    let creds = DEFAULT_LOCAL_CREDS;
    try {
      const saved = localStorage.getItem(LOCAL_ADMIN_CREDS_KEY);
      if (saved) creds = JSON.parse(saved);
    } catch {
      creds = DEFAULT_LOCAL_CREDS;
    }

    if (cleanEmail === creds.email.toLowerCase() && password === creds.password) {
      const localToken = `local-${Date.now()}`;
      localStorage.setItem(ADMIN_TOKEN_KEY, localToken);
      localStorage.setItem(ADMIN_EMAIL_KEY, creds.email);
      setAdminToken(localToken);
      setAdminEmail(creds.email);
      return { ok: true };
    }

    return { ok: false, error: 'Invalid email or password.' };
  };

  const logoutAdmin = () => {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    localStorage.removeItem(ADMIN_EMAIL_KEY);
    setAdminToken(null);
    setAdminEmail(null);
  };

  const changeAdminPassword = async (
    currentPassword: string,
    newPassword: string,
    newEmail?: string
  ) => {
    if (!newPassword || newPassword.length < 6) {
      return { ok: false, error: 'New password must be at least 6 characters.' };
    }

    if (backendMode === 'server' && adminToken) {
      const res = await safeFetchJson('/api/admin/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': adminToken,
        },
        body: JSON.stringify({ currentPassword, newPassword, newEmail }),
      });

      if (res) {
        if (!res.ok) {
          return { ok: false, error: res.data?.error || 'Could not update password.' };
        }
        if (res.data?.email) {
          localStorage.setItem(ADMIN_EMAIL_KEY, res.data.email);
          setAdminEmail(res.data.email);
        }
        localStorage.setItem(
          LOCAL_ADMIN_CREDS_KEY,
          JSON.stringify({
            email: res.data?.email || adminEmail || DEFAULT_LOCAL_CREDS.email,
            password: newPassword,
          })
        );
        return { ok: true };
      }
    }

    // Local fallback password update
    let creds = DEFAULT_LOCAL_CREDS;
    try {
      const saved = localStorage.getItem(LOCAL_ADMIN_CREDS_KEY);
      if (saved) creds = JSON.parse(saved);
    } catch {
      creds = DEFAULT_LOCAL_CREDS;
    }

    if (currentPassword !== creds.password) {
      return { ok: false, error: 'Current password is incorrect.' };
    }

    const nextEmail = newEmail && newEmail.trim() ? newEmail.trim().toLowerCase() : creds.email;
    localStorage.setItem(LOCAL_ADMIN_CREDS_KEY, JSON.stringify({ email: nextEmail, password: newPassword }));
    localStorage.setItem(ADMIN_EMAIL_KEY, nextEmail);
    setAdminEmail(nextEmail);
    return { ok: true };
  };

  const updateCompanyInfo = async (companyInfo: CompanyInfo) => {
    await persistCmsData({ ...siteData, companyInfo });
  };

  const updateHeroConfig = async (hero: SiteHeroConfig) => {
    await persistCmsData({ ...siteData, hero });
  };

  const updateSections = async (sections: HomeSectionsContent) => {
    await persistCmsData({ ...siteData, sections });
  };

  const updateDivisions = async (divisions: BusinessDivision[]) => {
    await persistCmsData({ ...siteData, divisions });
  };

  const addProperty = async (property: Property) => {
    await persistCmsData({
      ...siteData,
      properties: [property, ...siteData.properties],
    });
  };

  const updateProperty = async (property: Property) => {
    await persistCmsData({
      ...siteData,
      properties: siteData.properties.map((p) => (p.id === property.id ? property : p)),
    });
  };

  const deleteProperty = async (id: string) => {
    await persistCmsData({
      ...siteData,
      properties: siteData.properties.filter((p) => p.id !== id),
    });
  };

  const addProject = async (project: CorporateProject) => {
    await persistCmsData({
      ...siteData,
      projects: [project, ...siteData.projects],
    });
  };

  const updateProject = async (project: CorporateProject) => {
    await persistCmsData({
      ...siteData,
      projects: siteData.projects.map((p) => (p.id === project.id ? project : p)),
    });
  };

  const deleteProject = async (id: string) => {
    await persistCmsData({
      ...siteData,
      projects: siteData.projects.filter((p) => p.id !== id),
    });
  };

  const addBooking: SiteDataContextValue['addBooking'] = async (input) => {
    const newBooking: MeetingBooking = {
      id: input.id || `SRS-REQ-${Math.floor(100000 + Math.random() * 900000)}`,
      fullName: input.fullName,
      email: input.email,
      phone: input.phone,
      companyName: input.companyName || '',
      department: input.department,
      subject: input.subject,
      preferredDate: input.preferredDate,
      preferredTime: input.preferredTime,
      message: input.message || '',
      createdAt: input.createdAt || new Date().toISOString().split('T')[0],
      status: input.status || 'Confirmed',
      source: input.source || 'Book a Call',
      channel: input.channel || 'video',
    };

    const nextBookings = [newBooking, ...bookings];
    setBookings(nextBookings);
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(nextBookings));
    } catch {
      // Ignore storage error
    }

    if (backendMode === 'server') {
      await safeFetchJson('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBooking),
      });
    }

    return newBooking;
  };

  const updateBookingStatus = async (id: string, status: MeetingBooking['status']) => {
    const nextBookings = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    setBookings(nextBookings);
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(nextBookings));

    if (backendMode === 'server' && adminToken) {
      await safeFetchJson(`/api/bookings/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': adminToken,
        },
        body: JSON.stringify({ status }),
      });
    }
  };

  const deleteBooking = async (id: string) => {
    const nextBookings = bookings.filter((b) => b.id !== id);
    setBookings(nextBookings);
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(nextBookings));

    if (backendMode === 'server' && adminToken) {
      await safeFetchJson(`/api/bookings/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { 'x-admin-token': adminToken },
      });
    }
  };

  const resetToDefaults = async () => {
    setSiteData(DEFAULT_SITE_CONTENT);
    localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(DEFAULT_SITE_CONTENT));
    if (backendMode === 'server' && adminToken) {
      await safeFetchJson('/api/cms/reset', {
        method: 'POST',
        headers: { 'x-admin-token': adminToken },
      });
    }
  };

  const importSiteBackup = async (jsonString: string) => {
    try {
      const parsed = JSON.parse(jsonString) as Partial<SiteContentData>;
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.properties) || !Array.isArray(parsed.projects)) {
        return { ok: false, error: 'Invalid backup JSON format: missing properties or projects.' };
      }
      const merged: SiteContentData = {
        ...DEFAULT_SITE_CONTENT,
        ...parsed,
        companyInfo: { ...DEFAULT_SITE_CONTENT.companyInfo, ...(parsed.companyInfo || {}) },
        hero: { ...DEFAULT_SITE_CONTENT.hero, ...(parsed.hero || {}) },
        sections: { ...DEFAULT_SITE_CONTENT.sections, ...(parsed.sections || {}) },
      };
      await persistCmsData(merged);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON file.' };
    }
  };

  return (
    <SiteDataContext.Provider
      value={{
        siteData,
        bookings,
        isLoading,
        isSaving,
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
        addBooking,
        updateBookingStatus,
        deleteBooking,
        refreshBookings,
        resetToDefaults,
        importSiteBackup,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
};

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside <SiteDataProvider>');
  }
  return ctx;
}
