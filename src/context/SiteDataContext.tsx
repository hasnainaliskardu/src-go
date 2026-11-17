import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  signOut,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
} from 'firebase/auth';
import {
  SiteContentData,
  CompanyInfo,
  SiteHeroConfig,
  HomeSectionsContent,
  SiteSeoConfig,
  BusinessDivision,
  CorporateProject,
  Property,
  MeetingBooking,
} from '../types';
import { DEFAULT_SITE_CONTENT, DEFAULT_SAMPLE_BOOKINGS, DEFAULT_SEO_CONFIG, OFFICIAL_SRS_LOGO_URL } from '../data/mockData';
import { auth, googleAuthProvider, testFirestoreConnection } from '../lib/firebase';
import {
  isEmailAuthorizedAdmin,
  loadPublicCmsFromFirestore,
  seedAllCmsToFirestore,
  saveSiteConfigDoc,
  saveDivisionsToFirestore,
  upsertProjectInFirestore,
  deleteProjectInFirestore,
  upsertPropertyInFirestore,
  deletePropertyInFirestore,
  createBookingInFirestore,
  listBookingsFromFirestore,
  updateBookingStatusInFirestore,
  deleteBookingInFirestore,
  listAuthorizedAdminEmails,
  addAuthorizedAdminEmail,
  removeAuthorizedAdminEmail,
} from '../lib/firestoreCms';
import { dispatchServerLeadNotification } from '../utils/notifications';
import { trackLeadConversion } from '../utils/analytics';

const CMS_STORAGE_KEY = 'srs_cms_data_v1';
const BOOKINGS_STORAGE_KEY = 'srs_bookings_v1';
const ADMIN_TOKEN_KEY = 'srs_admin_token_v1';
const ADMIN_EMAIL_KEY = 'srs_admin_email_v1';

export interface BookingCreateResult extends MeetingBooking {
  emailDispatched?: boolean;
  webhookDispatched?: boolean;
}

interface SiteDataContextValue {
  siteData: SiteContentData;
  bookings: MeetingBooking[];
  isLoading: boolean;
  isSaving: boolean;
  backendMode: 'firebase' | 'server' | 'local';
  cloudConnected: boolean;
  isFirebaseAdmin: boolean;
  isAuthenticated: boolean;
  adminEmail: string | null;
  authorizedAdmins: string[];
  loginAdmin: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  loginWithGoogle: (expectedEmail: string) => Promise<{ ok: boolean; error?: string }>;
  logoutAdmin: () => Promise<void>;
  changeAdminPassword: (
    currentPassword: string,
    newPassword: string,
    newEmail?: string
  ) => Promise<{ ok: boolean; error?: string }>;
  inviteAdminEmail: (email: string) => Promise<{ ok: boolean; error?: string }>;
  revokeAdminEmail: (email: string) => Promise<void>;
  updateCompanyInfo: (companyInfo: CompanyInfo) => Promise<void>;
  updateHeroConfig: (hero: SiteHeroConfig) => Promise<void>;
  updateSections: (sections: HomeSectionsContent) => Promise<void>;
  updateSeo: (seo: SiteSeoConfig) => Promise<void>;
  updateDivisions: (divisions: BusinessDivision[]) => Promise<void>;
  addProperty: (property: Property) => Promise<void>;
  updateProperty: (property: Property) => Promise<void>;
  deleteProperty: (id: string) => Promise<void>;
  addProject: (project: CorporateProject) => Promise<void>;
  updateProject: (project: CorporateProject) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  addBooking: (
    booking: Omit<MeetingBooking, 'id' | 'createdAt' | 'status'> &
      Partial<Pick<MeetingBooking, 'id' | 'createdAt' | 'status'>>
  ) => Promise<BookingCreateResult>;
  updateBookingStatus: (id: string, status: MeetingBooking['status']) => Promise<void>;
  deleteBooking: (id: string) => Promise<void>;
  refreshBookings: () => Promise<void>;
  importSiteBackup: (jsonString: string) => Promise<{ ok: boolean; error?: string }>;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

async function safeFetchJson(
  url: string,
  options?: RequestInit
): Promise<{ ok: boolean; status: number; data: any } | null> {
  try {
    const res = await fetch(url, options);
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return null;
    }
    const data = await res.json();
    return { ok: res.ok, status: res.status, data };
  } catch {
    return null;
  }
}

function normalizeCompanyInfo(incoming?: Partial<CompanyInfo>): CompanyInfo {
  const merged = { ...DEFAULT_SITE_CONTENT.companyInfo, ...(incoming || {}) };
  if (!merged.logoUrl || !merged.logoUrl.trim()) {
    merged.logoUrl = OFFICIAL_SRS_LOGO_URL;
  }
  return merged;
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
          companyInfo: normalizeCompanyInfo(parsed.companyInfo),
          hero: { ...DEFAULT_SITE_CONTENT.hero, ...(parsed.hero || {}) },
          sections: { ...DEFAULT_SITE_CONTENT.sections, ...(parsed.sections || {}) },
          seo: { ...DEFAULT_SEO_CONFIG, ...(parsed.seo || {}) },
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
  const [cloudConnected, setCloudConnected] = useState(false);
  const [firestoreSeeded, setFirestoreSeeded] = useState(false);
  const [hasServerBackend, setHasServerBackend] = useState(false);
  const [isFirebaseAdmin, setIsFirebaseAdmin] = useState(false);
  const [adminToken, setAdminToken] = useState<string | null>(() => localStorage.getItem(ADMIN_TOKEN_KEY));
  const [adminEmail, setAdminEmail] = useState<string | null>(() => localStorage.getItem(ADMIN_EMAIL_KEY));
  const [authorizedAdmins, setAuthorizedAdmins] = useState<string[]>([
    'hasnainaliskardu@gmail.com',
    'admin@srspakistan.com',
  ]);

  const backendMode: 'firebase' | 'server' | 'local' = cloudConnected
    ? 'firebase'
    : hasServerBackend
    ? 'server'
    : 'local';

  const isAuthenticated = Boolean(isFirebaseAdmin || adminToken);

  // 1. Bootstrap Firestore public CMS + Express server fallback
  useEffect(() => {
    let active = true;

    const bootstrap = async () => {
      const [connected, firestoreCms, serverCmsRes] = await Promise.all([
        testFirestoreConnection(),
        loadPublicCmsFromFirestore(),
        safeFetchJson('/api/cms'),
      ]);

      if (!active) return;
      setCloudConnected(connected);

      if (firestoreCms.data) {
        setFirestoreSeeded(firestoreCms.seeded);
        setSiteData(firestoreCms.data);
        try {
          localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(firestoreCms.data));
        } catch {
          // Ignore quota warnings
        }
      }

      if (serverCmsRes && serverCmsRes.ok && serverCmsRes.data) {
        setHasServerBackend(true);
        if (!firestoreCms.data) {
          const merged: SiteContentData = {
            ...DEFAULT_SITE_CONTENT,
            ...serverCmsRes.data,
            companyInfo: normalizeCompanyInfo(serverCmsRes.data.companyInfo),
            hero: { ...DEFAULT_SITE_CONTENT.hero, ...(serverCmsRes.data.hero || {}) },
            sections: { ...DEFAULT_SITE_CONTENT.sections, ...(serverCmsRes.data.sections || {}) },
            seo: { ...DEFAULT_SEO_CONFIG, ...(serverCmsRes.data.seo || {}) },
          };
          setSiteData(merged);
          try {
            localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(merged));
          } catch {
            // Ignore quota warnings
          }
        }

        const storedToken = localStorage.getItem(ADMIN_TOKEN_KEY);
        if (storedToken) {
          const verifyRes = await safeFetchJson('/api/admin/verify', {
            headers: { 'x-admin-token': storedToken },
          });
          if (!active) return;
          if (!verifyRes || !verifyRes.data?.valid) {
            localStorage.removeItem(ADMIN_TOKEN_KEY);
            if (!auth.currentUser) {
              localStorage.removeItem(ADMIN_EMAIL_KEY);
              setAdminToken(null);
              setAdminEmail(null);
            }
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
      }

      if (active) setIsLoading(false);
    };

    bootstrap();
    return () => {
      active = false;
    };
  }, []);

  // 2. Listen to Firebase Auth state for live cloud admin sessions
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setIsFirebaseAdmin(false);
        return;
      }

      const authorized = await isEmailAuthorizedAdmin(user.email, user.emailVerified);
      if (!authorized) {
        setIsFirebaseAdmin(false);
        return;
      }

      const cleanEmail = (user.email || '').toLowerCase();
      setIsFirebaseAdmin(true);
      setAdminEmail(cleanEmail);
      localStorage.setItem(ADMIN_EMAIL_KEY, cleanEmail);

      // Seed Firestore on first authenticated admin session if empty
      if (!firestoreSeeded) {
        try {
          await seedAllCmsToFirestore(siteData, cleanEmail);
          setFirestoreSeeded(true);
          setCloudConnected(true);
        } catch {
          // Non-blocking seed fallback
        }
      }

      // Fetch private bookings & admin allowlist from Firestore
      try {
        const [cloudBookings, adminList] = await Promise.all([
          listBookingsFromFirestore(),
          listAuthorizedAdminEmails(),
        ]);
        if (cloudBookings.length > 0) {
          setBookings(cloudBookings);
          localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(cloudBookings));
        }
        setAuthorizedAdmins(adminList);
      } catch {
        // Ignore if transient read issue
      }
    });

    return () => unsub();
  }, [firestoreSeeded, siteData]);

  const syncServerAndLocalCms = useCallback(
    async (nextData: SiteContentData) => {
      setSiteData(nextData);
      try {
        localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(nextData));
      } catch {
        // Ignore quota warnings
      }
      if (hasServerBackend && adminToken) {
        await safeFetchJson('/api/cms', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-token': adminToken,
          },
          body: JSON.stringify(nextData),
        });
      }
    },
    [hasServerBackend, adminToken]
  );

  const refreshBookings = useCallback(async () => {
    if (isFirebaseAdmin) {
      try {
        const cloudBookings = await listBookingsFromFirestore();
        setBookings(cloudBookings);
        localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(cloudBookings));
        return;
      } catch {
        // Fall through
      }
    }
    if (hasServerBackend && adminToken) {
      const res = await safeFetchJson('/api/bookings', {
        headers: { 'x-admin-token': adminToken },
      });
      if (res && res.ok && Array.isArray(res.data)) {
        setBookings(res.data);
        localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(res.data));
      }
    }
  }, [isFirebaseAdmin, hasServerBackend, adminToken]);

  const loginWithGoogle = async (expectedEmail: string) => {
    const cleanExpected = expectedEmail.trim().toLowerCase();
    if (!cleanExpected || !cleanExpected.includes('@')) {
      return { ok: false, error: 'Enter your authorized corporate or owner email first.' };
    }

    try {
      googleAuthProvider.setCustomParameters({
        login_hint: cleanExpected,
        prompt: 'select_account',
      });
      const cred = await signInWithPopup(auth, googleAuthProvider);
      const signedInEmail = (cred.user.email || '').trim().toLowerCase();

      if (signedInEmail !== cleanExpected) {
        await signOut(auth);
        return {
          ok: false,
          error: `Selected Google account (${signedInEmail}) does not match the authorized email entered.`,
        };
      }

      const authorized = await isEmailAuthorizedAdmin(signedInEmail, cred.user.emailVerified);
      if (!authorized) {
        await signOut(auth);
        return {
          ok: false,
          error: 'Access Denied: Only authorized SRS & Co (Pvt) Ltd owners and invited staff may enter.',
        };
      }

      setIsFirebaseAdmin(true);
      setAdminEmail(signedInEmail);
      localStorage.setItem(ADMIN_EMAIL_KEY, signedInEmail);
      setCloudConnected(true);
      return { ok: true };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Verification failed.';
      if (msg.includes('popup-closed-by-user')) {
        return { ok: false, error: 'Verification popup was closed before completing.' };
      }
      return { ok: false, error: msg };
    }
  };

  const loginAdmin = async (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      return { ok: false, error: 'Email and password are required.' };
    }

    // 1. Try Firebase Email/Password auth first for cloud-synced admin accounts
    try {
      const fbCred = await signInWithEmailAndPassword(auth, cleanEmail, password);
      if (!fbCred.user.emailVerified) {
        await signOut(auth);
        return {
          ok: false,
          error: 'Email address is not verified in Firebase Authentication. Verify your email or use Owner Cloud Verification.',
        };
      }
      const authorized = await isEmailAuthorizedAdmin(fbCred.user.email, fbCred.user.emailVerified);
      if (!authorized) {
        await signOut(auth);
        return {
          ok: false,
          error: 'Access Denied: This email is not on the SRS Admin allowlist.',
        };
      }
      setIsFirebaseAdmin(true);
      setAdminEmail(cleanEmail);
      localStorage.setItem(ADMIN_EMAIL_KEY, cleanEmail);
      setCloudConnected(true);
      return { ok: true };
    } catch (fbErr) {
      const code = (fbErr as { code?: string })?.code || '';
      if (code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
        if (!hasServerBackend) {
          return { ok: false, error: 'Invalid corporate email or password.' };
        }
      }
    }

    // 2. Try Express server-side scrypt auth if running with Node backend
    if (hasServerBackend) {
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

    return {
      ok: false,
      error: 'Invalid credentials or unauthorized account. Only authorized SRS & Co staff may access this portal.',
    };
  };

  const logoutAdmin = async () => {
    try {
      if (auth.currentUser) {
        await signOut(auth);
      }
    } catch {
      // Ignore signout error
    }
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    localStorage.removeItem(ADMIN_EMAIL_KEY);
    setAdminToken(null);
    setAdminEmail(null);
    setIsFirebaseAdmin(false);
  };

  const changeAdminPassword = async (
    currentPassword: string,
    newPassword: string,
    newEmail?: string
  ) => {
    if (!newPassword || newPassword.length < 6) {
      return { ok: false, error: 'New password must be at least 6 characters.' };
    }

    if (hasServerBackend && adminToken) {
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
        return { ok: true };
      }
    }

    if (auth.currentUser && auth.currentUser.email) {
      const usesPasswordProvider = auth.currentUser.providerData.some(
        (p) => p.providerId === 'password'
      );
      if (!usesPasswordProvider) {
        return {
          ok: false,
          error:
            'Your session uses verified Google Owner authentication. Password changes apply to Email/Password accounts in Firebase Console.',
        };
      }
      try {
        const cred = EmailAuthProvider.credential(auth.currentUser.email, currentPassword);
        await reauthenticateWithCredential(auth.currentUser, cred);
        await updatePassword(auth.currentUser, newPassword);
        return { ok: true };
      } catch (err) {
        return {
          ok: false,
          error: err instanceof Error ? err.message : 'Current password is incorrect.',
        };
      }
    }

    return { ok: false, error: 'Active password-authenticated session required.' };
  };

  const inviteAdminEmail = async (email: string) => {
    const clean = email.trim().toLowerCase();
    if (!clean || !clean.includes('@')) {
      return { ok: false, error: 'Please enter a valid Google email address.' };
    }
    if (!isFirebaseAdmin) {
      return { ok: false, error: 'Sign in with Google Admin first to update cloud team access.' };
    }
    try {
      await addAuthorizedAdminEmail(clean, adminEmail || 'admin');
      const updated = await listAuthorizedAdminEmails();
      setAuthorizedAdmins(updated);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Failed to authorize email.' };
    }
  };

  const revokeAdminEmail = async (email: string) => {
    if (!isFirebaseAdmin) return;
    await removeAuthorizedAdminEmail(email);
    const updated = await listAuthorizedAdminEmails();
    setAuthorizedAdmins(updated);
  };

  const updateCompanyInfo = async (companyInfo: CompanyInfo) => {
    setIsSaving(true);
    const nextData = { ...siteData, companyInfo };
    await syncServerAndLocalCms(nextData);
    if (isFirebaseAdmin) {
      await saveSiteConfigDoc('company', companyInfo, adminEmail || 'admin');
    }
    setIsSaving(false);
  };

  const updateHeroConfig = async (hero: SiteHeroConfig) => {
    setIsSaving(true);
    const nextData = { ...siteData, hero };
    await syncServerAndLocalCms(nextData);
    if (isFirebaseAdmin) {
      await saveSiteConfigDoc('hero', hero, adminEmail || 'admin');
    }
    setIsSaving(false);
  };

  const updateSections = async (sections: HomeSectionsContent) => {
    setIsSaving(true);
    const nextData = { ...siteData, sections };
    await syncServerAndLocalCms(nextData);
    if (isFirebaseAdmin) {
      await saveSiteConfigDoc('sections', sections, adminEmail || 'admin');
    }
    setIsSaving(false);
  };

  const updateSeo = async (seo: SiteSeoConfig) => {
    setIsSaving(true);
    const nextData = { ...siteData, seo };
    await syncServerAndLocalCms(nextData);
    if (isFirebaseAdmin) {
      await saveSiteConfigDoc('seo', seo, adminEmail || 'admin');
    }
    setIsSaving(false);
  };

  const updateDivisions = async (divisions: BusinessDivision[]) => {
    setIsSaving(true);
    const nextData = { ...siteData, divisions };
    await syncServerAndLocalCms(nextData);
    if (isFirebaseAdmin) {
      await saveDivisionsToFirestore(divisions);
    }
    setIsSaving(false);
  };

  const addProperty = async (property: Property) => {
    setIsSaving(true);
    const nextData = {
      ...siteData,
      properties: [property, ...siteData.properties],
    };
    await syncServerAndLocalCms(nextData);
    if (isFirebaseAdmin) {
      await upsertPropertyInFirestore(property, 0);
    }
    setIsSaving(false);
  };

  const updateProperty = async (property: Property) => {
    setIsSaving(true);
    const idx = siteData.properties.findIndex((p) => p.id === property.id);
    const nextData = {
      ...siteData,
      properties: siteData.properties.map((p) => (p.id === property.id ? property : p)),
    };
    await syncServerAndLocalCms(nextData);
    if (isFirebaseAdmin) {
      await upsertPropertyInFirestore(property, idx >= 0 ? idx : 0);
    }
    setIsSaving(false);
  };

  const deleteProperty = async (id: string) => {
    setIsSaving(true);
    const nextData = {
      ...siteData,
      properties: siteData.properties.filter((p) => p.id !== id),
    };
    await syncServerAndLocalCms(nextData);
    if (isFirebaseAdmin) {
      await deletePropertyInFirestore(id);
    }
    setIsSaving(false);
  };

  const addProject = async (project: CorporateProject) => {
    setIsSaving(true);
    const nextData = {
      ...siteData,
      projects: [project, ...siteData.projects],
    };
    await syncServerAndLocalCms(nextData);
    if (isFirebaseAdmin) {
      await upsertProjectInFirestore(project, 0);
    }
    setIsSaving(false);
  };

  const updateProject = async (project: CorporateProject) => {
    setIsSaving(true);
    const idx = siteData.projects.findIndex((p) => p.id === project.id);
    const nextData = {
      ...siteData,
      projects: siteData.projects.map((p) => (p.id === project.id ? project : p)),
    };
    await syncServerAndLocalCms(nextData);
    if (isFirebaseAdmin) {
      await upsertProjectInFirestore(project, idx >= 0 ? idx : 0);
    }
    setIsSaving(false);
  };

  const deleteProject = async (id: string) => {
    setIsSaving(true);
    const nextData = {
      ...siteData,
      projects: siteData.projects.filter((p) => p.id !== id),
    };
    await syncServerAndLocalCms(nextData);
    if (isFirebaseAdmin) {
      await deleteProjectInFirestore(id);
    }
    setIsSaving(false);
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

    // Write directly to Cloud Firestore (public validated create rule)
    createBookingInFirestore(newBooking).catch((err) => {
      console.warn('Cloud booking write warning:', err);
    });

    if (hasServerBackend) {
      await safeFetchJson('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBooking),
      });
    }

    // Trigger serverless Email / Webhook alert
    const notifyResult = await dispatchServerLeadNotification({
      ...newBooking,
      targetEmail: siteData.companyInfo.email,
    });

    trackLeadConversion(newBooking.source || 'Lead', newBooking.department);

    return {
      ...newBooking,
      emailDispatched: notifyResult.emailSent,
      webhookDispatched: notifyResult.webhookSent,
    };
  };

  const updateBookingStatus = async (id: string, status: MeetingBooking['status']) => {
    const nextBookings = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    setBookings(nextBookings);
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(nextBookings));

    if (isFirebaseAdmin) {
      await updateBookingStatusInFirestore(id, status);
    }

    if (hasServerBackend && adminToken) {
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

    if (isFirebaseAdmin) {
      await deleteBookingInFirestore(id);
    }

    if (hasServerBackend && adminToken) {
      await safeFetchJson(`/api/bookings/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { 'x-admin-token': adminToken },
      });
    }
  };

  const importSiteBackup = async (jsonString: string) => {
    try {
      const parsed = JSON.parse(jsonString) as Partial<SiteContentData>;
      if (
        !parsed ||
        typeof parsed !== 'object' ||
        !Array.isArray(parsed.properties) ||
        !Array.isArray(parsed.projects)
      ) {
        return { ok: false, error: 'Invalid backup JSON format: missing properties or projects.' };
      }
      const merged: SiteContentData = {
        ...DEFAULT_SITE_CONTENT,
        ...parsed,
        companyInfo: normalizeCompanyInfo(parsed.companyInfo),
        hero: { ...DEFAULT_SITE_CONTENT.hero, ...(parsed.hero || {}) },
        sections: { ...DEFAULT_SITE_CONTENT.sections, ...(parsed.sections || {}) },
        seo: { ...DEFAULT_SEO_CONFIG, ...(parsed.seo || {}) },
      };
      await syncServerAndLocalCms(merged);
      if (isFirebaseAdmin) {
        await seedAllCmsToFirestore(merged, adminEmail || 'admin');
      }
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
        cloudConnected,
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
        addBooking,
        updateBookingStatus,
        deleteBooking,
        refreshBookings,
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
