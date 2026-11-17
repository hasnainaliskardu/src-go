import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
  orderBy,
  query,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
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
import { DEFAULT_SITE_CONTENT, DEFAULT_SEO_CONFIG, OFFICIAL_SRS_LOGO_URL } from '../data/mockData';

const BOOTSTRAP_ADMIN_EMAILS = ['hasnainaliskardu@gmail.com', 'admin@srspakistan.com'];

function stripUndefined<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefined(item)) as unknown as T;
  }
  if (value && typeof value === 'object') {
    const cleaned: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        cleaned[k] = stripUndefined(v);
      }
    }
    return cleaned as T;
  }
  return value;
}

export async function isEmailAuthorizedAdmin(email?: string | null, emailVerified?: boolean | null): Promise<boolean> {
  if (!email || !emailVerified) return false;
  const clean = email.trim().toLowerCase();
  if (BOOTSTRAP_ADMIN_EMAILS.includes(clean)) return true;
  try {
    const snap = await getDoc(doc(db, 'admin_emails', clean));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function loadPublicCmsFromFirestore(): Promise<{
  seeded: boolean;
  data: SiteContentData | null;
}> {
  try {
    const [
      companySnap,
      heroSnap,
      sectionsSnap,
      seoSnap,
      divisionsSnap,
      projectsSnap,
      propertiesSnap,
    ] = await Promise.all([
      getDoc(doc(db, 'site_config', 'company')),
      getDoc(doc(db, 'site_config', 'hero')),
      getDoc(doc(db, 'site_config', 'sections')),
      getDoc(doc(db, 'site_config', 'seo')),
      getDocs(query(collection(db, 'divisions'), orderBy('sortOrder', 'asc'))).catch(() =>
        getDocs(collection(db, 'divisions'))
      ),
      getDocs(query(collection(db, 'projects'), orderBy('sortOrder', 'asc'))).catch(() =>
        getDocs(collection(db, 'projects'))
      ),
      getDocs(query(collection(db, 'properties'), orderBy('sortOrder', 'asc'))).catch(() =>
        getDocs(collection(db, 'properties'))
      ),
    ]);

    const hasAnyConfig =
      companySnap.exists() || heroSnap.exists() || sectionsSnap.exists() || seoSnap.exists();

    if (!hasAnyConfig && projectsSnap.empty && propertiesSnap.empty) {
      return { seeded: false, data: null };
    }

    const companyPayload = companySnap.exists()
      ? ((companySnap.data().payload || {}) as Partial<CompanyInfo>)
      : {};
    const heroPayload = heroSnap.exists()
      ? ((heroSnap.data().payload || {}) as Partial<SiteHeroConfig>)
      : {};
    const sectionsPayload = sectionsSnap.exists()
      ? ((sectionsSnap.data().payload || {}) as Partial<HomeSectionsContent>)
      : {};
    const seoPayload = seoSnap.exists()
      ? ((seoSnap.data().payload || {}) as Partial<SiteSeoConfig>)
      : {};

    const divisions: BusinessDivision[] = divisionsSnap.empty
      ? DEFAULT_SITE_CONTENT.divisions
      : divisionsSnap.docs.map((d) => {
          const { updatedAt: _u, sortOrder: _s, ...rest } = d.data();
          return rest as BusinessDivision;
        });

    const projects: CorporateProject[] = projectsSnap.empty
      ? DEFAULT_SITE_CONTENT.projects
      : projectsSnap.docs.map((d) => {
          const { updatedAt: _u, sortOrder: _s, ...rest } = d.data();
          return rest as CorporateProject;
        });

    const properties: Property[] = propertiesSnap.empty
      ? DEFAULT_SITE_CONTENT.properties
      : propertiesSnap.docs.map((d) => {
          const { updatedAt: _u, sortOrder: _s, ...rest } = d.data();
          return rest as Property;
        });

    const mergedCompanyInfo: CompanyInfo = {
      ...DEFAULT_SITE_CONTENT.companyInfo,
      ...companyPayload,
      logoUrl:
        typeof companyPayload.logoUrl === 'string' && companyPayload.logoUrl.trim()
          ? companyPayload.logoUrl
          : OFFICIAL_SRS_LOGO_URL,
      shortName: companyPayload.shortName || DEFAULT_SITE_CONTENT.companyInfo.shortName,
    };

    return {
      seeded: hasAnyConfig,
      data: {
        ...DEFAULT_SITE_CONTENT,
        companyInfo: mergedCompanyInfo,
        hero: { ...DEFAULT_SITE_CONTENT.hero, ...heroPayload },
        sections: { ...DEFAULT_SITE_CONTENT.sections, ...sectionsPayload },
        seo: { ...DEFAULT_SEO_CONFIG, ...seoPayload },
        divisions,
        projects,
        properties,
      },
    };
  } catch (error) {
    console.warn('Firestore public read fallback to default/local:', error);
    return { seeded: false, data: null };
  }
}

export async function seedAllCmsToFirestore(data: SiteContentData, updatedBy: string): Promise<void> {
  const batch = writeBatch(db);
  const ts = serverTimestamp();

  const configs: Array<{ key: 'company' | 'hero' | 'sections' | 'seo'; payload: unknown }> = [
    { key: 'company', payload: data.companyInfo },
    { key: 'hero', payload: data.hero },
    { key: 'sections', payload: data.sections },
    { key: 'seo', payload: data.seo || DEFAULT_SEO_CONFIG },
  ];

  for (const cfg of configs) {
    batch.set(doc(db, 'site_config', cfg.key), {
      key: cfg.key,
      payload: stripUndefined(cfg.payload),
      updatedBy,
      updatedAt: ts,
    });
  }

  data.divisions.forEach((div, idx) => {
    batch.set(doc(db, 'divisions', div.id), {
      ...stripUndefined(div),
      sortOrder: idx,
      updatedAt: ts,
    });
  });

  data.projects.forEach((proj, idx) => {
    batch.set(doc(db, 'projects', proj.id), {
      ...stripUndefined(proj),
      sortOrder: idx,
      updatedAt: ts,
    });
  });

  data.properties.forEach((prop, idx) => {
    batch.set(doc(db, 'properties', prop.id), {
      ...stripUndefined(prop),
      sortOrder: idx,
      updatedAt: ts,
    });
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'site_config');
  }
}

export async function saveSiteConfigDoc(
  key: 'company' | 'hero' | 'sections' | 'seo',
  payload: CompanyInfo | SiteHeroConfig | HomeSectionsContent | SiteSeoConfig,
  updatedBy: string
): Promise<void> {
  const path = `site_config/${key}`;
  try {
    await setDoc(doc(db, 'site_config', key), {
      key,
      payload: stripUndefined(payload),
      updatedBy: updatedBy || 'admin',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveDivisionsToFirestore(divisions: BusinessDivision[]): Promise<void> {
  const batch = writeBatch(db);
  try {
    const existingSnap = await getDocs(collection(db, 'divisions'));
    const nextIds = new Set(divisions.map((d) => d.id));
    existingSnap.docs.forEach((docSnap) => {
      if (!nextIds.has(docSnap.id)) {
        batch.delete(docSnap.ref);
      }
    });
    divisions.forEach((div, idx) => {
      batch.set(doc(db, 'divisions', div.id), {
        ...stripUndefined(div),
        sortOrder: idx,
        updatedAt: serverTimestamp(),
      });
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'divisions');
  }
}

export async function upsertProjectInFirestore(project: CorporateProject, sortOrder = 0): Promise<void> {
  try {
    await setDoc(doc(db, 'projects', project.id), {
      ...stripUndefined(project),
      sortOrder,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `projects/${project.id}`);
  }
}

export async function deleteProjectInFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'projects', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `projects/${id}`);
  }
}

export async function upsertPropertyInFirestore(property: Property, sortOrder = 0): Promise<void> {
  try {
    await setDoc(doc(db, 'properties', property.id), {
      ...stripUndefined(property),
      sortOrder,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `properties/${property.id}`);
  }
}

export async function deletePropertyInFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'properties', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `properties/${id}`);
  }
}

export async function createBookingInFirestore(booking: MeetingBooking): Promise<void> {
  try {
    await setDoc(doc(db, 'bookings', booking.id), {
      ...stripUndefined(booking),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `bookings/${booking.id}`);
  }
}

export async function listBookingsFromFirestore(): Promise<MeetingBooking[]> {
  try {
    const snap = await getDocs(collection(db, 'bookings'));
    const list = snap.docs.map((d) => {
      const { updatedAt: _u, ...rest } = d.data();
      return rest as MeetingBooking;
    });
    return list.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'bookings');
  }
}

export async function updateBookingStatusInFirestore(
  id: string,
  status: MeetingBooking['status']
): Promise<void> {
  try {
    await updateDoc(doc(db, 'bookings', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `bookings/${id}`);
  }
}

export async function deleteBookingInFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'bookings', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `bookings/${id}`);
  }
}

export async function listAuthorizedAdminEmails(): Promise<string[]> {
  try {
    const snap = await getDocs(collection(db, 'admin_emails'));
    const invited = snap.docs.map((d) => d.id.toLowerCase());
    return Array.from(new Set([...BOOTSTRAP_ADMIN_EMAILS, ...invited]));
  } catch {
    return BOOTSTRAP_ADMIN_EMAILS;
  }
}

export async function addAuthorizedAdminEmail(email: string, addedBy: string): Promise<void> {
  const clean = email.trim().toLowerCase();
  try {
    await setDoc(doc(db, 'admin_emails', clean), {
      email: clean,
      addedBy,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `admin_emails/${clean}`);
  }
}

export async function removeAuthorizedAdminEmail(email: string): Promise<void> {
  const clean = email.trim().toLowerCase();
  if (BOOTSTRAP_ADMIN_EMAILS.includes(clean)) return;
  try {
    await deleteDoc(doc(db, 'admin_emails', clean));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `admin_emails/${clean}`);
  }
}
