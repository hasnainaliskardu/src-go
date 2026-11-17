import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { DEFAULT_SITE_CONTENT, DEFAULT_SAMPLE_BOOKINGS, DEFAULT_SEO_CONFIG } from './src/data/mockData.js';
import type { SiteContentData, MeetingBooking } from './src/types/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '.data');
const CMS_FILE = path.join(DATA_DIR, 'cms-db.json');
const BOOKINGS_FILE = path.join(DATA_DIR, 'bookings-db.json');
const AUTH_FILE = path.join(DATA_DIR, 'admin-auth.json');

const DEFAULT_ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@srspakistan.com';
const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'SRS@2026';

interface AuthStore {
  email: string;
  salt: string;
  passwordHash: string;
  updatedAt: string;
}

const activeTokens = new Map<string, { email: string; expiresAt: number }>();

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function readAuthStore(): AuthStore {
  ensureDataDir();
  if (!fs.existsSync(AUTH_FILE)) {
    const salt = crypto.randomBytes(16).toString('hex');
    const initial: AuthStore = {
      email: DEFAULT_ADMIN_EMAIL.toLowerCase(),
      salt,
      passwordHash: hashPassword(DEFAULT_ADMIN_PASSWORD, salt),
      updatedAt: new Date().toISOString(),
    };
    fs.writeFileSync(AUTH_FILE, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  return JSON.parse(fs.readFileSync(AUTH_FILE, 'utf-8')) as AuthStore;
}

function writeAuthStore(store: AuthStore) {
  ensureDataDir();
  fs.writeFileSync(AUTH_FILE, JSON.stringify(store, null, 2), 'utf-8');
}

function readCmsData(): SiteContentData {
  ensureDataDir();
  if (!fs.existsSync(CMS_FILE)) {
    fs.writeFileSync(CMS_FILE, JSON.stringify(DEFAULT_SITE_CONTENT, null, 2), 'utf-8');
    return DEFAULT_SITE_CONTENT;
  }
  try {
    const raw = fs.readFileSync(CMS_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<SiteContentData>;
    return {
      ...DEFAULT_SITE_CONTENT,
      ...parsed,
      companyInfo: { ...DEFAULT_SITE_CONTENT.companyInfo, ...(parsed.companyInfo || {}) },
      hero: { ...DEFAULT_SITE_CONTENT.hero, ...(parsed.hero || {}) },
      sections: { ...DEFAULT_SITE_CONTENT.sections, ...(parsed.sections || {}) },
      seo: { ...DEFAULT_SEO_CONFIG, ...(parsed.seo || {}) },
    };
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

function writeCmsData(data: SiteContentData) {
  ensureDataDir();
  fs.writeFileSync(CMS_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

function readBookings(): MeetingBooking[] {
  ensureDataDir();
  if (!fs.existsSync(BOOKINGS_FILE)) {
    fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(DEFAULT_SAMPLE_BOOKINGS, null, 2), 'utf-8');
    return DEFAULT_SAMPLE_BOOKINGS;
  }
  try {
    return JSON.parse(fs.readFileSync(BOOKINGS_FILE, 'utf-8')) as MeetingBooking[];
  } catch {
    return DEFAULT_SAMPLE_BOOKINGS;
  }
}

function writeBookings(bookings: MeetingBooking[]) {
  ensureDataDir();
  fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2), 'utf-8');
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const token = req.headers['x-admin-token'];
  if (typeof token !== 'string' || !token) {
    res.status(401).json({ error: 'Unauthorized: Missing admin session token' });
    return;
  }
  const session = activeTokens.get(token);
  if (!session || session.expiresAt < Date.now()) {
    activeTokens.delete(token);
    res.status(401).json({ error: 'Session expired. Please sign in again.' });
    return;
  }
  next();
}

function resolveServerPort(): number {
  const portFlagIndex = process.argv.indexOf('--port');
  if (portFlagIndex !== -1 && process.argv[portFlagIndex + 1]) {
    const cliPort = Number(process.argv[portFlagIndex + 1]);
    if (Number.isFinite(cliPort) && cliPort > 0) return cliPort;
  }
  const envPort = Number(process.env.PORT);
  const nginxPort = Number(process.env.NGINX_PORT);
  if (Number.isFinite(envPort) && envPort > 0 && envPort !== nginxPort) {
    return envPort;
  }
  return Number(process.env.DEFAULT_APP_PORT) || 3000;
}

async function startServer() {
  const app = express();
  const PORT = resolveServerPort();

  app.use(express.json({ limit: '15mb' }));

  // Initialize storage on boot
  readAuthStore();
  readCmsData();
  readBookings();

  // Health Check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'srs-cms-backend' });
  });

  // Public CMS Read
  app.get('/api/cms', (_req, res) => {
    res.json(readCmsData());
  });

  // Admin CMS Update
  app.put('/api/cms', requireAdmin, (req, res) => {
    try {
      const payload = req.body as SiteContentData;
      if (!payload || typeof payload !== 'object') {
        res.status(400).json({ error: 'Invalid CMS payload' });
        return;
      }
      writeCmsData(payload);
      res.json({ ok: true, data: payload });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to save CMS data' });
    }
  });

  // Dynamic robots.txt & sitemap.xml for srspakistan.com
  app.get('/robots.txt', (_req, res) => {
    const cms = readCmsData();
    const rawDomain = (cms.seo?.domain || 'srspakistan.com').replace(/^https?:\/\//i, '').replace(/\/+$/, '');
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: https://${rawDomain}/sitemap.xml\n`
    );
  });

  app.get('/sitemap.xml', (_req, res) => {
    const cms = readCmsData();
    const rawDomain = (cms.seo?.domain || 'srspakistan.com').replace(/^https?:\/\//i, '').replace(/\/+$/, '');
    const baseUrl = `https://${rawDomain}`;
    const today = new Date().toISOString().split('T')[0];

    const staticUrls = [
      { loc: `${baseUrl}/`, changefreq: 'weekly', priority: '1.0' },
      { loc: `${baseUrl}/about`, changefreq: 'monthly', priority: '0.8' },
      { loc: `${baseUrl}/projects`, changefreq: 'weekly', priority: '0.9' },
      { loc: `${baseUrl}/properties`, changefreq: 'weekly', priority: '0.9' },
      { loc: `${baseUrl}/book-meeting`, changefreq: 'monthly', priority: '0.8' },
      { loc: `${baseUrl}/contact`, changefreq: 'monthly', priority: '0.8' },
    ];

    const projectUrls = (cms.projects || []).map((p) => ({
      loc: `${baseUrl}/projects/${p.slug}`,
      changefreq: 'monthly',
      priority: '0.8',
    }));

    const propertyUrls = (cms.properties || []).map((p) => ({
      loc: `${baseUrl}/property/${p.slug}`,
      changefreq: 'weekly',
      priority: '0.8',
    }));

    const allUrls = [...staticUrls, ...projectUrls, ...propertyUrls];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allUrls
      .map(
        (u) =>
          `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
      )
      .join('\n')}\n</urlset>\n`;

    res.type('application/xml').send(xml);
  });

  // Bookings Read (Admin)
  app.get('/api/bookings', requireAdmin, (_req, res) => {
    res.json(readBookings());
  });

  // Bookings Create (Public from Book a Call / Book a Meeting / Contact Page)
  app.post('/api/bookings', (req, res) => {
    try {
      const body = req.body as Partial<MeetingBooking>;
      const newBooking: MeetingBooking = {
        id: body.id || `SRS-REQ-${Math.floor(100000 + Math.random() * 900000)}`,
        fullName: body.fullName || 'Anonymous Client',
        email: body.email || '',
        phone: body.phone || '',
        companyName: body.companyName || '',
        department: body.department || 'General Executive Liaison',
        subject: body.subject || 'Corporate Inquiry',
        preferredDate: body.preferredDate || new Date().toISOString().split('T')[0],
        preferredTime: body.preferredTime || 'Flexible Window',
        message: body.message || '',
        createdAt: body.createdAt || new Date().toISOString().split('T')[0],
        status: body.status || 'Pending',
        source: body.source || 'Book a Call',
        channel: body.channel || 'video',
      };
      const existing = readBookings();
      const updated = [newBooking, ...existing];
      writeBookings(updated);
      res.status(201).json({ ok: true, booking: newBooking });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to save booking' });
    }
  });

  // Server-side Lead Email / Webhook Notification (mirrors Vercel /api/notify-lead)
  app.post('/api/notify-lead', async (req, res) => {
    try {
      const body = (req.body || {}) as Record<string, string | undefined>;
      const fullName = (body.fullName || 'Client').slice(0, 160);
      const email = (body.email || '').slice(0, 200);
      const phone = (body.phone || '').slice(0, 60);
      const companyName = (body.companyName || '').slice(0, 180);
      const department = (body.department || 'General Corporate Affairs').slice(0, 160);
      const subject = (body.subject || 'New Lead Inquiry').slice(0, 300);
      const preferredDate = (body.preferredDate || '').slice(0, 40);
      const preferredTime = (body.preferredTime || '').slice(0, 80);
      const message = (body.message || '').slice(0, 4000);
      const source = (body.source || 'Website').slice(0, 80);
      const channel = (body.channel || 'in_person').slice(0, 40);
      const id = (body.id || `SRS-${Date.now()}`).slice(0, 80);

      const resendKey = process.env.RESEND_API_KEY;
      const toEmail = process.env.LEAD_NOTIFY_EMAIL || body.targetEmail || 'info@srspakistan.com';
      const fromEmail = process.env.RESEND_FROM_EMAIL || 'SRS Co. Private Limited <onboarding@resend.dev>';
      const webhookUrl = process.env.LEAD_WEBHOOK_URL;

      let emailSent = false;
      let webhookSent = false;

      if (resendKey) {
        const resendRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [toEmail],
            reply_to: email && email.includes('@') ? email : undefined,
            subject: `[SRS Lead · ${id}] ${fullName} — ${department}`,
            text: `${source}: ${subject}\nRef: ${id}\nName: ${fullName}\nEmail: ${email}\nPhone: ${phone}\nCompany: ${companyName}\nDivision: ${department}\nSchedule: ${preferredDate} (${preferredTime}, ${channel})\n\n${message}`,
          }),
        });
        emailSent = resendRes.ok;
      }

      if (webhookUrl) {
        const hookRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id,
            fullName,
            email,
            phone,
            companyName,
            department,
            subject,
            preferredDate,
            preferredTime,
            message,
            source,
            channel,
            domain: 'srspakistan.com',
            receivedAt: new Date().toISOString(),
          }),
        });
        webhookSent = hookRes.ok;
      }

      res.json({ ok: true, emailSent, webhookSent });
    } catch (err) {
      res.json({
        ok: false,
        emailSent: false,
        webhookSent: false,
        error: err instanceof Error ? err.message : 'Notification dispatch failed',
      });
    }
  });

  // Booking Status Update (Admin)
  app.patch('/api/bookings/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    const { status } = req.body as { status?: MeetingBooking['status'] };
    const bookings = readBookings();
    const idx = bookings.findIndex((b) => b.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Booking not found' });
      return;
    }
    if (status) {
      bookings[idx] = { ...bookings[idx], status };
    }
    writeBookings(bookings);
    res.json({ ok: true, booking: bookings[idx] });
  });

  // Booking Delete (Admin)
  app.delete('/api/bookings/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    const bookings = readBookings().filter((b) => b.id !== id);
    writeBookings(bookings);
    res.json({ ok: true });
  });

  // Admin Login
  app.post('/api/admin/login', (req, res) => {
    const { email, password } = req.body as { email?: string; password?: string };
    const store = readAuthStore();
    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }
    const cleanEmail = email.trim().toLowerCase();
    const candidateHash = hashPassword(password, store.salt);
    const valid =
      cleanEmail === store.email &&
      crypto.timingSafeEqual(Buffer.from(candidateHash, 'hex'), Buffer.from(store.passwordHash, 'hex'));

    if (!valid) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const token = crypto.randomBytes(32).toString('hex');
    activeTokens.set(token, {
      email: store.email,
      expiresAt: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
    });

    res.json({ ok: true, token, email: store.email });
  });

  // Verify Existing Session Token
  app.get('/api/admin/verify', (req, res) => {
    const token = req.headers['x-admin-token'];
    if (typeof token !== 'string') {
      res.status(401).json({ valid: false });
      return;
    }
    const session = activeTokens.get(token);
    if (!session || session.expiresAt < Date.now()) {
      res.status(401).json({ valid: false });
      return;
    }
    res.json({ valid: true, email: session.email });
  });

  // Admin Change Password
  app.post('/api/admin/change-password', requireAdmin, (req, res) => {
    const { currentPassword, newPassword, newEmail } = req.body as {
      currentPassword?: string;
      newPassword?: string;
      newEmail?: string;
    };

    if (!currentPassword || !newPassword || newPassword.length < 6) {
      res.status(400).json({ error: 'Current password and a new password (min 6 chars) are required.' });
      return;
    }

    const store = readAuthStore();
    const currentHash = hashPassword(currentPassword, store.salt);
    const isMatch = crypto.timingSafeEqual(
      Buffer.from(currentHash, 'hex'),
      Buffer.from(store.passwordHash, 'hex')
    );

    if (!isMatch) {
      res.status(403).json({ error: 'Current password is incorrect.' });
      return;
    }

    const newSalt = crypto.randomBytes(16).toString('hex');
    const updatedStore: AuthStore = {
      email: newEmail && newEmail.trim() ? newEmail.trim().toLowerCase() : store.email,
      salt: newSalt,
      passwordHash: hashPassword(newPassword, newSalt),
      updatedAt: new Date().toISOString(),
    };
    writeAuthStore(updatedStore);
    res.json({ ok: true, email: updatedStore.email, updatedAt: updatedStore.updatedAt });
  });

  // Mount Vite middleware in development or serve static build in production
  const isProductionBundle = process.env.NODE_ENV === 'production' || __filename.endsWith('.js');
  if (!isProductionBundle) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SRS Co. Private Limited server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
