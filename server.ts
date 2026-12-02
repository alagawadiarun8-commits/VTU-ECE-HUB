import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import multer from 'multer';
import dotenv from 'dotenv';
import { SUBJECTS, ALL_MODULES } from './src/data/curriculumIndex.ts';
import type { ModuleData, AuthUser, UserProgressData } from './src/types/curriculum.ts';

dotenv.config();

const PORT = 3000;
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const UPLOADS_DIR = path.resolve(ROOT_DIR, 'uploads');
const DB_FILE = path.resolve(DATA_DIR, 'vtu-hub-db.json');
const AUTH_FILE = path.resolve(DATA_DIR, 'auth-store.json');
const PROGRESS_FILE = path.resolve(DATA_DIR, 'user-progress.json');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// Session secret from env or secure ephemeral CSPRNG
const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16
    ? process.env.SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

interface StoredUser {
  id: string;
  name: string;
  email: string;
  usn?: string;
  role: 'student' | 'admin';
  salt: string;
  passwordHash: string;
  createdAt: string;
}

interface AuthStore {
  users: StoredUser[];
  adminClaimed: boolean;
}

interface CurriculumDb {
  modules: ModuleData[];
}

function loadCurriculumDb(): CurriculumDb {
  if (!fs.existsSync(DB_FILE)) {
    const initial: CurriculumDb = { modules: ALL_MODULES };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as CurriculumDb;
    const existingList = Array.isArray(parsed.modules) ? parsed.modules : [];
    const existingMap = new Map(existingList.map((m) => [m.id, m]));
    const seededIds = new Set(ALL_MODULES.map((m) => m.id));

    const refreshedModules: ModuleData[] = ALL_MODULES.map((seeded) => {
      const existing = existingMap.get(seeded.id);
      if (existing && (existing.originalPdfStoragePath || existing.updatedAt)) {
        return existing;
      }
      return seeded;
    });

    for (const extra of existingList) {
      if (!seededIds.has(extra.id) && (extra.originalPdfStoragePath || extra.updatedAt)) {
        refreshedModules.push(extra);
      }
    }

    const merged: CurriculumDb = { modules: refreshedModules };
    const nextJson = JSON.stringify(merged, null, 2);
    if (nextJson !== raw) {
      fs.writeFileSync(DB_FILE, nextJson, 'utf-8');
    }
    return merged;
  } catch {
    const fallback: CurriculumDb = { modules: ALL_MODULES };
    fs.writeFileSync(DB_FILE, JSON.stringify(fallback, null, 2), 'utf-8');
    return fallback;
  }
}

function saveCurriculumDb(db: CurriculumDb): void {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
}

function loadAuthStore(): AuthStore {
  if (!fs.existsSync(AUTH_FILE)) {
    const initial: AuthStore = { users: [], adminClaimed: false };
    fs.writeFileSync(AUTH_FILE, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    return JSON.parse(fs.readFileSync(AUTH_FILE, 'utf-8')) as AuthStore;
  } catch {
    return { users: [], adminClaimed: false };
  }
}

function saveAuthStore(store: AuthStore): void {
  fs.writeFileSync(AUTH_FILE, JSON.stringify(store, null, 2), 'utf-8');
}

function loadProgressStore(): Record<string, UserProgressData> {
  if (!fs.existsSync(PROGRESS_FILE)) {
    fs.writeFileSync(PROGRESS_FILE, JSON.stringify({}, null, 2), 'utf-8');
    return {};
  }
  try {
    return JSON.parse(fs.readFileSync(PROGRESS_FILE, 'utf-8')) as Record<string, UserProgressData>;
  } catch {
    return {};
  }
}

function saveProgressStore(store: Record<string, UserProgressData>): void {
  fs.writeFileSync(PROGRESS_FILE, JSON.stringify(store, null, 2), 'utf-8');
}

function hashPassword(password: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash: derived };
}

function verifyPassword(password: string, salt: string, expectedHashHex: string): boolean {
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  const expectedBuf = Buffer.from(expectedHashHex, 'hex');
  if (derivedBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(derivedBuf, expectedBuf);
}

function constantTimeEquals(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

interface TokenPayload {
  sub: string;
  email: string;
  name: string;
  usn?: string;
  role: 'student' | 'admin';
  exp: number;
}

function signToken(user: AuthUser): string {
  const payload: TokenPayload = {
    sub: user.id,
    email: user.email,
    name: user.name,
    usn: user.usn,
    role: user.role,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  };
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(body).digest('base64url');
  return `${body}.${sig}`;
}

function verifyToken(token: string): AuthUser | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(body).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf-8')) as TokenPayload;
    if (!payload.exp || payload.exp < Date.now()) return null;
    return {
      id: payload.sub,
      email: payload.email,
      name: payload.name,
      usn: payload.usn,
      role: payload.role,
    };
  } catch {
    return null;
  }
}

interface AuthenticatedRequest extends Request {
  user?: AuthUser;
}

function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }
  const token = header.slice('Bearer '.length).trim();
  const user = verifyToken(token);
  if (!user) {
    res.status(401).json({ error: 'Invalid or expired session token' });
    return;
  }
  req.user = user;
  next();
}

function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  requireAuth(req, res, () => {
    if (!req.user || req.user.role !== 'admin') {
      res.status(403).json({ error: 'Administrator privileges required' });
      return;
    }
    next();
  });
}

function isSafeResourceUrl(rawUrl: string): boolean {
  if (typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (trimmed.startsWith('/api/') || trimmed.startsWith('/uploads/') || trimmed.startsWith('/src/assets/')) {
    return !trimmed.includes('..');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function escapeHtml(value: string): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Configure Multer for safe file uploads (PDF & PNG/JPG/WEBP diagrams)
const allowedExtensions = new Set(['.pdf', '.png', '.jpg', '.jpeg', '.webp']);
const allowedMimes = new Set([
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/webp',
]);

const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      const safeExt = allowedExtensions.has(ext) ? ext : '.bin';
      cb(null, `${crypto.randomUUID()}${safeExt}`);
    },
  }),
  limits: { fileSize: 15 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowedExtensions.has(ext) || !allowedMimes.has(file.mimetype)) {
      cb(new Error('Only PDF, PNG, JPG, and WEBP files are permitted.'));
      return;
    }
    cb(null, true);
  },
});

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '16mb' }));

  let curriculumDb = loadCurriculumDb();

  // ==================== AUTH ROUTES ====================
  app.get('/api/auth/admin-status', (_req: Request, res: Response) => {
    const store = loadAuthStore();
    const envConfigured = Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
    res.json({
      adminClaimed: store.adminClaimed,
      envPasscodeConfigured: envConfigured,
    });
  });

  app.post('/api/auth/signup', (req: Request, res: Response) => {
    const { name, email, usn, password } = req.body ?? {};
    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      name.trim().length < 2 ||
      !email.includes('@') ||
      password.length < 6
    ) {
      res.status(400).json({ error: 'Valid name, email, and password (min 6 chars) are required.' });
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();
    const store = loadAuthStore();
    if (store.users.some((u) => u.email === normalizedEmail)) {
      res.status(409).json({ error: 'An account with this email already exists.' });
      return;
    }

    const { salt, hash } = hashPassword(password);
    const newUser: StoredUser = {
      id: `stu_${crypto.randomUUID()}`,
      name: name.trim().slice(0, 80),
      email: normalizedEmail,
      usn: typeof usn === 'string' ? usn.trim().toUpperCase().slice(0, 20) : undefined,
      role: 'student',
      salt,
      passwordHash: hash,
      createdAt: new Date().toISOString(),
    };

    store.users.push(newUser);
    saveAuthStore(store);

    const authUser: AuthUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      usn: newUser.usn,
      role: 'student',
    };
    const token = signToken(authUser);
    res.status(201).json({ user: authUser, token });
  });

  app.post('/api/auth/login', (req: Request, res: Response) => {
    const { email, password } = req.body ?? {};
    if (typeof email !== 'string' || typeof password !== 'string') {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }
    const normalizedEmail = email.trim().toLowerCase();
    const store = loadAuthStore();
    const user = store.users.find((u) => u.email === normalizedEmail);
    if (!user || !verifyPassword(password, user.salt, user.passwordHash)) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }
    const authUser: AuthUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      usn: user.usn,
      role: user.role,
    };
    const token = signToken(authUser);
    res.json({ user: authUser, token });
  });

  app.post('/api/auth/claim-admin', (req: Request, res: Response) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    if (envPasscode) {
      res.status(403).json({ error: 'Admin passcode is managed via server environment configuration.' });
      return;
    }
    const store = loadAuthStore();
    if (store.adminClaimed) {
      res.status(403).json({ error: 'Administrator account has already been claimed.' });
      return;
    }
    const { name, email, password } = req.body ?? {};
    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      name.trim().length < 2 ||
      !email.includes('@') ||
      password.length < 8
    ) {
      res.status(400).json({ error: 'Valid name, email, and admin password (min 8 chars) are required.' });
      return;
    }
    const normalizedEmail = email.trim().toLowerCase();
    const { salt, hash } = hashPassword(password);
    const existingIdx = store.users.findIndex((u) => u.email === normalizedEmail);
    const adminRecord: StoredUser = {
      id: existingIdx >= 0 ? store.users[existingIdx].id : `adm_${crypto.randomUUID()}`,
      name: name.trim().slice(0, 80),
      email: normalizedEmail,
      role: 'admin',
      salt,
      passwordHash: hash,
      createdAt: new Date().toISOString(),
    };
    if (existingIdx >= 0) {
      store.users[existingIdx] = adminRecord;
    } else {
      store.users.push(adminRecord);
    }
    store.adminClaimed = true;
    saveAuthStore(store);

    const authUser: AuthUser = {
      id: adminRecord.id,
      name: adminRecord.name,
      email: adminRecord.email,
      role: 'admin',
    };
    res.status(201).json({ user: authUser, token: signToken(authUser) });
  });

  app.post('/api/auth/admin-login', (req: Request, res: Response) => {
    const { email, password } = req.body ?? {};
    if (typeof password !== 'string' || password.length === 0) {
      res.status(400).json({ error: 'Admin password is required.' });
      return;
    }
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    if (envPasscode && constantTimeEquals(password, envPasscode)) {
      const adminEmail =
        typeof email === 'string' && email.includes('@')
          ? email.trim().toLowerCase()
          : 'admin@vtuecehub.edu';
      const authUser: AuthUser = {
        id: 'adm_env',
        name: 'VTU ECE Hub Administrator',
        email: adminEmail,
        role: 'admin',
      };
      res.json({ user: authUser, token: signToken(authUser) });
      return;
    }

    const store = loadAuthStore();
    if (typeof email !== 'string' || !email.includes('@')) {
      res.status(401).json({ error: 'Invalid admin credentials.' });
      return;
    }
    const normalizedEmail = email.trim().toLowerCase();
    const adminUser = store.users.find((u) => u.email === normalizedEmail && u.role === 'admin');
    if (!adminUser || !verifyPassword(password, adminUser.salt, adminUser.passwordHash)) {
      res.status(401).json({ error: 'Invalid admin credentials.' });
      return;
    }
    const authUser: AuthUser = {
      id: adminUser.id,
      name: adminUser.name,
      email: adminUser.email,
      role: 'admin',
    };
    res.json({ user: authUser, token: signToken(authUser) });
  });

  app.get('/api/auth/me', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    res.json({ user: req.user });
  });

  // ==================== USER PROGRESS & BOOKMARKS ====================
  app.get('/api/progress', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    const store = loadProgressStore();
    const progress = store[req.user!.id] || {
      completedTopics: {},
      bookmarkedTopics: {},
      bookmarkedPages: {},
    };
    res.json({
      completedTopics: progress.completedTopics || {},
      bookmarkedTopics: progress.bookmarkedTopics || {},
      bookmarkedPages: progress.bookmarkedPages || {},
    });
  });

  app.put('/api/progress', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    const { completedTopics, bookmarkedTopics, bookmarkedPages } = req.body ?? {};
    if (typeof completedTopics !== 'object' || typeof bookmarkedTopics !== 'object') {
      res.status(400).json({ error: 'Invalid progress payload.' });
      return;
    }
    const store = loadProgressStore();
    store[req.user!.id] = {
      completedTopics: completedTopics || {},
      bookmarkedTopics: bookmarkedTopics || {},
      bookmarkedPages:
        bookmarkedPages && typeof bookmarkedPages === 'object' ? bookmarkedPages : {},
    };
    saveProgressStore(store);
    res.json(store[req.user!.id]);
  });

  // ==================== PUBLIC CURRICULUM ROUTES ====================
  app.get('/api/subjects', (_req: Request, res: Response) => {
    const enriched = SUBJECTS.map((subj) => {
      const mods = curriculumDb.modules
        .filter((m) => m.subjectCode.toUpperCase() === subj.code.toUpperCase())
        .sort((a, b) => a.moduleNumber - b.moduleNumber)
        .map((m) => ({
          id: m.id,
          moduleNumber: m.moduleNumber,
          unitLabel: m.unitLabel,
          title: m.title,
          topicCount: m.topics.length,
          diagramCount: m.diagrams.length,
          formulaCount: m.formulas.length,
          mcqCount: m.mcqs.length,
        }));
      return { ...subj, modules: mods };
    });
    res.json({ subjects: enriched });
  });

  app.get('/api/subjects/:code', (req: Request, res: Response) => {
    const code = String(req.params.code || '').toUpperCase();
    const subject = SUBJECTS.find((s) => s.code.toUpperCase() === code);
    if (!subject) {
      res.status(404).json({ error: `Subject ${code} not found.` });
      return;
    }
    const modules = curriculumDb.modules
      .filter((m) => m.subjectCode.toUpperCase() === code)
      .sort((a, b) => a.moduleNumber - b.moduleNumber)
      .map((m) => ({
        id: m.id,
        moduleNumber: m.moduleNumber,
        unitLabel: m.unitLabel,
        title: m.title,
        introduction: m.introduction,
        topicCount: m.topics.length,
        topics: m.topics.map((t) => ({ id: t.id, number: t.number, title: t.title })),
      }));
    res.json({ subject, modules });
  });

  app.get('/api/subjects/:code/modules/:moduleNumber', (req: Request, res: Response) => {
    const code = String(req.params.code || '').toUpperCase();
    const modNum = Number(req.params.moduleNumber);
    const subject = SUBJECTS.find((s) => s.code.toUpperCase() === code);
    if (!subject || !Number.isInteger(modNum)) {
      res.status(404).json({ error: 'Module not found.' });
      return;
    }
    const mod = curriculumDb.modules.find(
      (m) => m.subjectCode.toUpperCase() === code && m.moduleNumber === modNum
    );
    if (!mod) {
      res.status(404).json({ error: `Module ${modNum} not found for ${code}.` });
      return;
    }
    if (mod.published === false) {
      res.json({
        subject,
        module: {
          ...mod,
          published: false,
          originalPdfStoragePath: undefined,
          verbatimPages: [],
          topics: [],
          diagrams: [],
          formulas: [],
          importantPoints: [],
          examQuestions: [],
          mcqs: [],
          resources: mod.resources.filter((r) => !r.isUploadedFile),
        },
      });
      return;
    }
    res.json({ subject, module: mod });
  });

  // Real downloadable printable study handout for every module/experiment
  app.get('/api/subjects/:code/modules/:moduleNumber/handout', (req: Request, res: Response) => {
    const code = String(req.params.code || '').toUpperCase();
    const modNum = Number(req.params.moduleNumber);
    const subject = SUBJECTS.find((s) => s.code.toUpperCase() === code);
    const mod = curriculumDb.modules.find(
      (m) => m.subjectCode.toUpperCase() === code && m.moduleNumber === modNum
    );
    if (!subject || !mod) {
      res.status(404).send('Handout not found');
      return;
    }

    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(subject.code)} ${escapeHtml(mod.unitLabel)} ${mod.moduleNumber} - ${escapeHtml(mod.title)}</title>
<style>
  body { font-family: Georgia, serif; max-width: 820px; margin: 40px auto; padding: 0 24px; color: #0f172a; line-height: 1.65; }
  h1, h2, h3 { font-family: system-ui, sans-serif; color: #0b1f3a; }
  .meta { color: #475569; font-size: 14px; border-bottom: 2px solid #1d4ed8; padding-bottom: 12px; margin-bottom: 24px; }
  .box { border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; margin: 16px 0; background: #f8fafc; }
  .formula { font-family: monospace; background: #eef2ff; padding: 8px 12px; border-radius: 4px; }
  @media print { body { margin: 12mm; } }
</style>
</head>
<body>
  <div class="meta">
    <strong>VTU ECE HUB – 5th Semester (${escapeHtml(subject.scheme)})</strong><br />
    ${escapeHtml(subject.code)} · ${escapeHtml(subject.name)} · ${escapeHtml(mod.unitLabel)} ${mod.moduleNumber}<br />
    Reference Portal: ${escapeHtml(mod.vtugoUrl)}
  </div>
  <h1>${escapeHtml(mod.unitLabel)} ${mod.moduleNumber}: ${escapeHtml(mod.title)}</h1>
  <p>${escapeHtml(mod.introduction)}</p>
  <h2>1. Complete Topic Notes</h2>
  ${mod.topics
    .map(
      (t) => `
    <h3>${escapeHtml(t.number)} ${escapeHtml(t.title)}</h3>
    <p><em>${escapeHtml(t.summary)}</em></p>
    ${t.explanation.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
    ${
      t.definitions.length > 0
        ? `<div class="box"><strong>Key Definitions:</strong><ul>${t.definitions
            .map((d) => `<li><strong>${escapeHtml(d.term)}:</strong> ${escapeHtml(d.definition)}</li>`)
            .join('')}</ul></div>`
        : ''
    }
    ${
      t.workedExample
        ? `<div class="box"><strong>Worked Example:</strong><p>${escapeHtml(t.workedExample.problem)}</p><ol>${t.workedExample.solutionSteps
            .map((s) => `<li>${escapeHtml(s)}</li>`)
            .join('')}</ol><p><strong>Answer:</strong> ${escapeHtml(t.workedExample.answer)}</p></div>`
        : ''
    }
  `
    )
    .join('')}
  <h2>2. Important Formulas</h2>
  ${mod.formulas
    .map(
      (f) => `<div class="box"><strong>${escapeHtml(f.name)}</strong><div class="formula">${escapeHtml(f.plainText)}</div><p>${escapeHtml(f.explanation)}</p></div>`
    )
    .join('')}
  <h2>3. Important VTU Exam Questions</h2>
  ${mod.examQuestions
    .map(
      (q) => `<div class="box"><strong>[${q.marks} Marks · ${escapeHtml(q.type)}]</strong> ${escapeHtml(q.question)}<ul>${q.answerOutline
        .map((a) => `<li>${escapeHtml(a)}</li>`)
        .join('')}</ul></div>`
    )
    .join('')}
</body>
</html>`;

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${subject.code}-${mod.unitLabel}-${mod.moduleNumber}-Study-Handout.html"`
    );
    res.send(html);
  });

  // ==================== ADMIN CMS ROUTES ====================
  app.get(
    '/api/admin/subjects/:code/modules/:moduleNumber',
    requireAdmin,
    (req: AuthenticatedRequest, res: Response) => {
      const code = String(req.params.code || '').toUpperCase();
      const modNum = Number(req.params.moduleNumber);
      const subject = SUBJECTS.find((s) => s.code.toUpperCase() === code);
      const mod = curriculumDb.modules.find(
        (m) => m.subjectCode.toUpperCase() === code && m.moduleNumber === modNum
      );
      if (!subject || !mod) {
        res.status(404).json({ error: 'Module not found.' });
        return;
      }
      res.json({ subject, module: mod });
    }
  );

  app.put(
    '/api/admin/subjects/:code/modules/:moduleNumber',
    requireAdmin,
    (req: AuthenticatedRequest, res: Response) => {
      const code = String(req.params.code || '').toUpperCase();
      const modNum = Number(req.params.moduleNumber);
      const idx = curriculumDb.modules.findIndex(
        (m) => m.subjectCode.toUpperCase() === code && m.moduleNumber === modNum
      );
      if (idx < 0) {
        res.status(404).json({ error: 'Module not found.' });
        return;
      }

      const incoming = req.body as Partial<ModuleData>;
      if (!incoming || typeof incoming !== 'object') {
        res.status(400).json({ error: 'Invalid module update payload.' });
        return;
      }

      // Validate external resource/diagram/PDF URLs strictly
      if (incoming.sourcePdfUrl && !isSafeResourceUrl(incoming.sourcePdfUrl)) {
        res.status(400).json({ error: 'Invalid or unsafe source PDF URL.' });
        return;
      }
      if (incoming.originalPdfStoragePath && !isSafeResourceUrl(incoming.originalPdfStoragePath)) {
        res.status(400).json({ error: 'Invalid or unsafe stored PDF path.' });
        return;
      }
      if (Array.isArray(incoming.resources)) {
        for (const r of incoming.resources) {
          if (!isSafeResourceUrl(r.url)) {
            res.status(400).json({ error: `Invalid or unsafe resource URL: ${String(r.url)}` });
            return;
          }
        }
      }
      if (Array.isArray(incoming.diagrams)) {
        for (const d of incoming.diagrams) {
          if (d.kind === 'image' && d.imageUrl && !isSafeResourceUrl(d.imageUrl)) {
            res.status(400).json({ error: 'Invalid or unsafe diagram image URL.' });
            return;
          }
        }
      }
      if (Array.isArray(incoming.verbatimPages)) {
        for (const vp of incoming.verbatimPages) {
          if (vp.fallbackImageUrl && !isSafeResourceUrl(vp.fallbackImageUrl)) {
            res.status(400).json({ error: 'Invalid fallback page image URL.' });
            return;
          }
          if (Array.isArray(vp.extractedDiagramUrls)) {
            for (const u of vp.extractedDiagramUrls) {
              if (!isSafeResourceUrl(u)) {
                res.status(400).json({ error: 'Invalid extracted diagram URL.' });
                return;
              }
            }
          }
        }
      }

      const allowedStatuses = new Set([
        'Original PDF verified',
        'Text extraction verified',
        'Mathematical content verified',
        'Diagram extraction verified',
        'Ready to publish',
        'Verification required',
      ]);

      const current = curriculumDb.modules[idx];
      const updated: ModuleData = {
        ...current,
        title: typeof incoming.title === 'string' && incoming.title.trim() ? incoming.title.trim() : current.title,
        introduction:
          typeof incoming.introduction === 'string' ? incoming.introduction.trim() : current.introduction,
        vtugoUrl:
          typeof incoming.vtugoUrl === 'string' && isSafeResourceUrl(incoming.vtugoUrl)
            ? incoming.vtugoUrl.trim()
            : current.vtugoUrl,
        sourcePdfUrl:
          incoming.sourcePdfUrl === ''
            ? undefined
            : typeof incoming.sourcePdfUrl === 'string'
            ? incoming.sourcePdfUrl.trim()
            : current.sourcePdfUrl,
        originalPdfStoragePath:
          incoming.originalPdfStoragePath === ''
            ? undefined
            : typeof incoming.originalPdfStoragePath === 'string'
            ? incoming.originalPdfStoragePath.trim()
            : current.originalPdfStoragePath,
        originalPdfFileName:
          typeof incoming.originalPdfFileName === 'string'
            ? incoming.originalPdfFileName.trim()
            : current.originalPdfFileName,
        pageCount:
          typeof incoming.pageCount === 'number' && Number.isFinite(incoming.pageCount)
            ? incoming.pageCount
            : current.pageCount,
        published: typeof incoming.published === 'boolean' ? incoming.published : current.published,
        verificationStatus:
          typeof incoming.verificationStatus === 'string' && allowedStatuses.has(incoming.verificationStatus)
            ? incoming.verificationStatus
            : current.verificationStatus,
        verificationChecklist:
          incoming.verificationChecklist && typeof incoming.verificationChecklist === 'object'
            ? incoming.verificationChecklist
            : current.verificationChecklist,
        sourceAttribution:
          typeof incoming.sourceAttribution === 'string'
            ? incoming.sourceAttribution.trim()
            : current.sourceAttribution,
        verbatimPages: Array.isArray(incoming.verbatimPages)
          ? incoming.verbatimPages
          : current.verbatimPages,
        topics: Array.isArray(incoming.topics) ? incoming.topics : current.topics,
        diagrams: Array.isArray(incoming.diagrams) ? incoming.diagrams : current.diagrams,
        formulas: Array.isArray(incoming.formulas) ? incoming.formulas : current.formulas,
        importantPoints: Array.isArray(incoming.importantPoints)
          ? incoming.importantPoints
          : current.importantPoints,
        examQuestions: Array.isArray(incoming.examQuestions)
          ? incoming.examQuestions
          : current.examQuestions,
        mcqs: Array.isArray(incoming.mcqs) ? incoming.mcqs : current.mcqs,
        resources: Array.isArray(incoming.resources) ? incoming.resources : current.resources,
        updatedAt: new Date().toISOString(),
      };

      curriculumDb.modules[idx] = updated;
      saveCurriculumDb(curriculumDb);
      res.json({ module: updated });
    }
  );

  app.post(
    '/api/admin/upload',
    requireAdmin,
    (req: AuthenticatedRequest, res: Response) => {
      upload.single('file')(req, res, (err: unknown) => {
        if (err) {
          const message = err instanceof Error ? err.message : 'File upload failed.';
          res.status(400).json({ error: message });
          return;
        }
        const uploadedFile = (req as Request & { file?: Express.Multer.File }).file;
        if (!uploadedFile) {
          res.status(400).json({ error: 'No file attached.' });
          return;
        }
        res.status(201).json({
          url: `/uploads/${uploadedFile.filename}`,
          originalName: uploadedFile.originalname,
          mimeType: uploadedFile.mimetype,
          size: uploadedFile.size,
        });
      });
    }
  );

  app.get('/uploads/:filename', (req: Request, res: Response) => {
    const filename = String(req.params.filename || '');
    if (!/^[a-zA-Z0-9._-]+$/.test(filename)) {
      res.status(400).json({ error: 'Invalid filename.' });
      return;
    }
    const resolved = path.resolve(UPLOADS_DIR, filename);
    if (!resolved.startsWith(UPLOADS_DIR + path.sep) || !fs.existsSync(resolved)) {
      res.status(404).json({ error: 'File not found.' });
      return;
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (path.extname(resolved).toLowerCase() === '.pdf') {
      res.setHeader('Content-Disposition', `inline; filename="${filename}"`);
    }
    res.sendFile(resolved);
  });

  // ==================== VITE / STATIC SPA SERVING ====================
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VTU ECE HUB server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start VTU ECE HUB server:', err);
  process.exit(1);
});
