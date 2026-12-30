import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import type {
  AIVideoItem,
  AgencySnapshot,
  CompanyStat,
  EnquiryItem,
  EnquiryStatus,
  MediaAsset,
  PageContent,
  ProjectItem,
  ServiceItem,
  SiteSettings,
  TeamMember,
  TestimonialItem,
} from "@/types/agency";
import {
  SEED_AI_VIDEOS,
  SEED_MEDIA,
  SEED_PAGES,
  SEED_PROJECTS,
  SEED_SERVICES,
  SEED_SETTINGS,
  SEED_STATS,
  SEED_TEAM,
  SEED_TESTIMONIALS,
} from "./seed";

interface SqliteStatement {
  run: (...params: unknown[]) => unknown;
  get: (...params: unknown[]) => Record<string, unknown> | undefined;
  all: (...params: unknown[]) => Record<string, unknown>[];
}

interface SqliteDb {
  exec: (sql: string) => void;
  prepare: (sql: string) => SqliteStatement;
}

interface MemoryStore {
  settings: SiteSettings;
  stats: CompanyStat[];
  services: ServiceItem[];
  projects: ProjectItem[];
  aiVideos: AIVideoItem[];
  testimonials: TestimonialItem[];
  team: TeamMember[];
  media: MediaAsset[];
  pages: PageContent[];
  enquiries: EnquiryItem[];
}

function resolveDataDir(): string {
  if (process.env.VERCEL === "1") {
    return path.join(os.tmpdir(), "webteamservices-data");
  }
  return path.join(process.cwd(), "data");
}

const DATA_DIR = resolveDataDir();
const DB_PATH = path.join(DATA_DIR, "webteamservices.db");

declare global {
  var __wtsSqliteDb: SqliteDb | undefined;
  var __wtsMemoryStore: MemoryStore | undefined;
  var __wtsUseMemory: boolean | undefined;
}

function getMemoryStore(): MemoryStore {
  if (!globalThis.__wtsMemoryStore) {
    globalThis.__wtsMemoryStore = {
      settings: structuredClone(SEED_SETTINGS),
      stats: structuredClone(SEED_STATS),
      services: structuredClone(SEED_SERVICES),
      projects: structuredClone(SEED_PROJECTS),
      aiVideos: structuredClone(SEED_AI_VIDEOS),
      testimonials: structuredClone(SEED_TESTIMONIALS),
      team: structuredClone(SEED_TEAM),
      media: structuredClone(SEED_MEDIA),
      pages: structuredClone(SEED_PAGES),
      enquiries: [],
    };
  }
  return globalThis.__wtsMemoryStore;
}

function loadSqliteConstructor(): (new (path: string) => SqliteDb) | null {
  try {
    const proc = process as unknown as {
      getBuiltinModule?: (name: string) => {
        DatabaseSync?: new (path: string) => SqliteDb;
      };
    };
    const mod = proc.getBuiltinModule?.("node:sqlite");
    return mod?.DatabaseSync ?? null;
  } catch {
    return null;
  }
}

function getDb(): SqliteDb | null {
  if (globalThis.__wtsUseMemory) return null;
  if (globalThis.__wtsSqliteDb) return globalThis.__wtsSqliteDb;

  const DatabaseSync = loadSqliteConstructor();
  if (!DatabaseSync) {
    globalThis.__wtsUseMemory = true;
    return null;
  }

  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    const db = new DatabaseSync(DB_PATH);
    db.exec(`
      PRAGMA busy_timeout = 5000;
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS settings (
        id TEXT PRIMARY KEY,
        json TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS stats (
        id TEXT PRIMARY KEY,
        sort_order INTEGER NOT NULL DEFAULT 0,
        json TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS services (
        id TEXT PRIMARY KEY,
        slug TEXT UNIQUE NOT NULL,
        sort_order INTEGER NOT NULL DEFAULT 0,
        json TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS projects (
        id TEXT PRIMARY KEY,
        slug TEXT UNIQUE NOT NULL,
        sort_order INTEGER NOT NULL DEFAULT 0,
        json TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS ai_videos (
        id TEXT PRIMARY KEY,
        sort_order INTEGER NOT NULL DEFAULT 0,
        json TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS testimonials (
        id TEXT PRIMARY KEY,
        sort_order INTEGER NOT NULL DEFAULT 0,
        json TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS team (
        id TEXT PRIMARY KEY,
        sort_order INTEGER NOT NULL DEFAULT 0,
        json TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS media (
        id TEXT PRIMARY KEY,
        created_at TEXT NOT NULL,
        json TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS pages (
        slug TEXT PRIMARY KEY,
        json TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS enquiries (
        id TEXT PRIMARY KEY,
        status TEXT NOT NULL DEFAULT 'new',
        created_at TEXT NOT NULL,
        json TEXT NOT NULL
      );
    `);

    seedIfEmpty(db);
    globalThis.__wtsSqliteDb = db;
    return db;
  } catch (err) {
    console.warn("[DB] Falling back to in-memory seed store:", err);
    globalThis.__wtsUseMemory = true;
    return null;
  }
}

function seedIfEmpty(db: SqliteDb) {
  const existingSettings = db
    .prepare("SELECT id FROM settings WHERE id = 'default'")
    .get();
  if (!existingSettings) {
    db.prepare("INSERT OR IGNORE INTO settings (id, json) VALUES (?, ?)").run(
      "default",
      JSON.stringify(SEED_SETTINGS)
    );
  }

  const statCount = db.prepare("SELECT COUNT(*) as c FROM stats").get() as {
    c: number;
  };
  if (statCount.c === 0) {
    const stmt = db.prepare(
      "INSERT OR IGNORE INTO stats (id, sort_order, json) VALUES (?, ?, ?)"
    );
    for (const s of SEED_STATS) {
      stmt.run(s.id, s.sortOrder, JSON.stringify(s));
    }
  }

  const srvCount = db.prepare("SELECT COUNT(*) as c FROM services").get() as {
    c: number;
  };
  if (srvCount.c === 0) {
    const stmt = db.prepare(
      "INSERT OR IGNORE INTO services (id, slug, sort_order, json) VALUES (?, ?, ?, ?)"
    );
    for (const s of SEED_SERVICES) {
      stmt.run(s.id, s.slug, s.sortOrder, JSON.stringify(s));
    }
  } else {
    const ecomSrv = SEED_SERVICES.find((s) => s.id === "srv-ecommerce");
    if (ecomSrv) {
      db.prepare(
        "INSERT OR IGNORE INTO services (id, slug, sort_order, json) VALUES (?, ?, ?, ?)"
      ).run(
        ecomSrv.id,
        ecomSrv.slug,
        ecomSrv.sortOrder,
        JSON.stringify(ecomSrv)
      );
    }
  }

  const projCount = db.prepare("SELECT COUNT(*) as c FROM projects").get() as {
    c: number;
  };
  if (projCount.c === 0) {
    const stmt = db.prepare(
      "INSERT OR IGNORE INTO projects (id, slug, sort_order, json) VALUES (?, ?, ?, ?)"
    );
    for (const p of SEED_PROJECTS) {
      stmt.run(p.id, p.slug, p.sortOrder, JSON.stringify(p));
    }
  } else {
    const needsPortfolioMigration = db
      .prepare(
        "SELECT id FROM projects WHERE id IN ('proj-pulse-mobile', 'proj-nova-web', 'proj-it-software') LIMIT 1"
      )
      .get();
    if (needsPortfolioMigration) {
      db.prepare("DELETE FROM projects").run();
      const stmt = db.prepare(
        "INSERT OR IGNORE INTO projects (id, slug, sort_order, json) VALUES (?, ?, ?, ?)"
      );
      for (const p of SEED_PROJECTS) {
        stmt.run(p.id, p.slug, p.sortOrder, JSON.stringify(p));
      }
    }
  }

  const vidCount = db.prepare("SELECT COUNT(*) as c FROM ai_videos").get() as {
    c: number;
  };
  if (vidCount.c === 0) {
    const stmt = db.prepare(
      "INSERT OR IGNORE INTO ai_videos (id, sort_order, json) VALUES (?, ?, ?)"
    );
    for (const v of SEED_AI_VIDEOS) {
      stmt.run(v.id, v.sortOrder, JSON.stringify(v));
    }
  }

  const testCount = db
    .prepare("SELECT COUNT(*) as c FROM testimonials")
    .get() as { c: number };
  if (testCount.c === 0 && SEED_TESTIMONIALS.length > 0) {
    const stmt = db.prepare(
      "INSERT OR IGNORE INTO testimonials (id, sort_order, json) VALUES (?, ?, ?)"
    );
    for (const t of SEED_TESTIMONIALS) {
      stmt.run(t.id, t.sortOrder, JSON.stringify(t));
    }
  }

  const teamCount = db.prepare("SELECT COUNT(*) as c FROM team").get() as {
    c: number;
  };
  if (teamCount.c === 0) {
    const stmt = db.prepare(
      "INSERT OR IGNORE INTO team (id, sort_order, json) VALUES (?, ?, ?)"
    );
    for (const m of SEED_TEAM) {
      stmt.run(m.id, m.sortOrder, JSON.stringify(m));
    }
  }

  const medCount = db.prepare("SELECT COUNT(*) as c FROM media").get() as {
    c: number;
  };
  if (medCount.c === 0) {
    const stmt = db.prepare(
      "INSERT OR IGNORE INTO media (id, created_at, json) VALUES (?, ?, ?)"
    );
    for (const m of SEED_MEDIA) {
      stmt.run(m.id, m.createdAt, JSON.stringify(m));
    }
  }

  const pageCount = db.prepare("SELECT COUNT(*) as c FROM pages").get() as {
    c: number;
  };
  if (pageCount.c === 0) {
    const stmt = db.prepare(
      "INSERT OR IGNORE INTO pages (slug, json) VALUES (?, ?)"
    );
    for (const p of SEED_PAGES) {
      stmt.run(p.slug, JSON.stringify(p));
    }
  }
}

export function getSiteSettings(): SiteSettings {
  const db = getDb();
  if (!db) return getMemoryStore().settings;
  const row = db
    .prepare("SELECT json FROM settings WHERE id = 'default'")
    .get() as { json: string } | undefined;
  return row
    ? ({ ...SEED_SETTINGS, ...JSON.parse(row.json) } as SiteSettings)
    : SEED_SETTINGS;
}

export function updateSiteSettings(
  patch: Partial<SiteSettings>
): SiteSettings {
  const db = getDb();
  const current = getSiteSettings();
  const next: SiteSettings = {
    ...current,
    ...patch,
    id: "default",
    socialLinks: {
      ...current.socialLinks,
      ...(patch.socialLinks || {}),
    },
    updatedAt: new Date().toISOString(),
  };
  if (!db) {
    getMemoryStore().settings = next;
    return next;
  }
  db.prepare("INSERT OR REPLACE INTO settings (id, json) VALUES (?, ?)").run(
    "default",
    JSON.stringify(next)
  );
  return next;
}

export function listStats(): CompanyStat[] {
  const db = getDb();
  if (!db) {
    return [...getMemoryStore().stats].sort(
      (a, b) => a.sortOrder - b.sortOrder
    );
  }
  const rows = db
    .prepare("SELECT json FROM stats ORDER BY sort_order ASC")
    .all() as { json: string }[];
  return rows.map((r) => JSON.parse(r.json) as CompanyStat);
}

export function upsertStat(item: CompanyStat): CompanyStat {
  const db = getDb();
  const record: CompanyStat = {
    ...item,
    id: item.id || `stat-${crypto.randomUUID().slice(0, 8)}`,
  };
  if (!db) {
    const store = getMemoryStore();
    const idx = store.stats.findIndex((s) => s.id === record.id);
    if (idx >= 0) store.stats[idx] = record;
    else store.stats.push(record);
    return record;
  }
  db.prepare(
    "INSERT OR REPLACE INTO stats (id, sort_order, json) VALUES (?, ?, ?)"
  ).run(record.id, record.sortOrder, JSON.stringify(record));
  return record;
}

export function deleteStat(id: string): boolean {
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    store.stats = store.stats.filter((s) => s.id !== id);
    return true;
  }
  db.prepare("DELETE FROM stats WHERE id = ?").run(id);
  return true;
}

export function listServices(): ServiceItem[] {
  const db = getDb();
  if (!db) {
    return [...getMemoryStore().services].sort(
      (a, b) => a.sortOrder - b.sortOrder
    );
  }
  const rows = db
    .prepare("SELECT json FROM services ORDER BY sort_order ASC")
    .all() as { json: string }[];
  return rows.map((r) => JSON.parse(r.json) as ServiceItem);
}

export function getServiceBySlug(slug: string): ServiceItem | null {
  const db = getDb();
  if (!db) {
    return getMemoryStore().services.find((s) => s.slug === slug) ?? null;
  }
  const row = db
    .prepare("SELECT json FROM services WHERE slug = ?")
    .get(slug) as { json: string } | undefined;
  return row ? (JSON.parse(row.json) as ServiceItem) : null;
}

export function upsertService(item: ServiceItem): ServiceItem {
  const db = getDb();
  const record: ServiceItem = {
    ...item,
    id: item.id || `srv-${crypto.randomUUID().slice(0, 8)}`,
  };
  if (!db) {
    const store = getMemoryStore();
    const idx = store.services.findIndex((s) => s.id === record.id);
    if (idx >= 0) store.services[idx] = record;
    else store.services.push(record);
    return record;
  }
  db.prepare(
    "INSERT OR REPLACE INTO services (id, slug, sort_order, json) VALUES (?, ?, ?, ?)"
  ).run(record.id, record.slug, record.sortOrder, JSON.stringify(record));
  return record;
}

export function deleteService(id: string): boolean {
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    store.services = store.services.filter((s) => s.id !== id);
    return true;
  }
  db.prepare("DELETE FROM services WHERE id = ?").run(id);
  return true;
}

export function listProjects(): ProjectItem[] {
  const db = getDb();
  if (!db) {
    return [...getMemoryStore().projects].sort(
      (a, b) => a.sortOrder - b.sortOrder
    );
  }
  const rows = db
    .prepare("SELECT json FROM projects ORDER BY sort_order ASC")
    .all() as { json: string }[];
  return rows.map((r) => JSON.parse(r.json) as ProjectItem);
}

export function getProjectBySlug(slug: string): ProjectItem | null {
  const db = getDb();
  if (!db) {
    return getMemoryStore().projects.find((p) => p.slug === slug) ?? null;
  }
  const row = db
    .prepare("SELECT json FROM projects WHERE slug = ?")
    .get(slug) as { json: string } | undefined;
  return row ? (JSON.parse(row.json) as ProjectItem) : null;
}

export function upsertProject(item: ProjectItem): ProjectItem {
  const db = getDb();
  const record: ProjectItem = {
    ...item,
    id: item.id || `proj-${crypto.randomUUID().slice(0, 8)}`,
  };
  if (!db) {
    const store = getMemoryStore();
    const idx = store.projects.findIndex((p) => p.id === record.id);
    if (idx >= 0) store.projects[idx] = record;
    else store.projects.push(record);
    return record;
  }
  db.prepare(
    "INSERT OR REPLACE INTO projects (id, slug, sort_order, json) VALUES (?, ?, ?, ?)"
  ).run(record.id, record.slug, record.sortOrder, JSON.stringify(record));
  return record;
}

export function deleteProject(id: string): boolean {
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    store.projects = store.projects.filter((p) => p.id !== id);
    return true;
  }
  db.prepare("DELETE FROM projects WHERE id = ?").run(id);
  return true;
}

export function listAIVideos(): AIVideoItem[] {
  const db = getDb();
  if (!db) {
    return [...getMemoryStore().aiVideos].sort(
      (a, b) => a.sortOrder - b.sortOrder
    );
  }
  const rows = db
    .prepare("SELECT json FROM ai_videos ORDER BY sort_order ASC")
    .all() as { json: string }[];
  return rows.map((r) => JSON.parse(r.json) as AIVideoItem);
}

export function upsertAIVideo(item: AIVideoItem): AIVideoItem {
  const db = getDb();
  const record: AIVideoItem = {
    ...item,
    id: item.id || `aiv-${crypto.randomUUID().slice(0, 8)}`,
  };
  if (!db) {
    const store = getMemoryStore();
    const idx = store.aiVideos.findIndex((v) => v.id === record.id);
    if (idx >= 0) store.aiVideos[idx] = record;
    else store.aiVideos.push(record);
    return record;
  }
  db.prepare(
    "INSERT OR REPLACE INTO ai_videos (id, sort_order, json) VALUES (?, ?, ?)"
  ).run(record.id, record.sortOrder, JSON.stringify(record));
  return record;
}

export function deleteAIVideo(id: string): boolean {
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    store.aiVideos = store.aiVideos.filter((v) => v.id !== id);
    return true;
  }
  db.prepare("DELETE FROM ai_videos WHERE id = ?").run(id);
  return true;
}

export function listTestimonials(): TestimonialItem[] {
  const db = getDb();
  if (!db) {
    return [...getMemoryStore().testimonials].sort(
      (a, b) => a.sortOrder - b.sortOrder
    );
  }
  const rows = db
    .prepare("SELECT json FROM testimonials ORDER BY sort_order ASC")
    .all() as { json: string }[];
  return rows.map((r) => JSON.parse(r.json) as TestimonialItem);
}

export function upsertTestimonial(item: TestimonialItem): TestimonialItem {
  const db = getDb();
  const record: TestimonialItem = {
    ...item,
    id: item.id || `test-${crypto.randomUUID().slice(0, 8)}`,
  };
  if (!db) {
    const store = getMemoryStore();
    const idx = store.testimonials.findIndex((t) => t.id === record.id);
    if (idx >= 0) store.testimonials[idx] = record;
    else store.testimonials.push(record);
    return record;
  }
  db.prepare(
    "INSERT OR REPLACE INTO testimonials (id, sort_order, json) VALUES (?, ?, ?)"
  ).run(record.id, record.sortOrder, JSON.stringify(record));
  return record;
}

export function deleteTestimonial(id: string): boolean {
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    store.testimonials = store.testimonials.filter((t) => t.id !== id);
    return true;
  }
  db.prepare("DELETE FROM testimonials WHERE id = ?").run(id);
  return true;
}

export function listTeam(): TeamMember[] {
  const db = getDb();
  if (!db) {
    return [...getMemoryStore().team].sort(
      (a, b) => a.sortOrder - b.sortOrder
    );
  }
  const rows = db
    .prepare("SELECT json FROM team ORDER BY sort_order ASC")
    .all() as { json: string }[];
  return rows.map((r) => JSON.parse(r.json) as TeamMember);
}

export function upsertTeamMember(item: TeamMember): TeamMember {
  const db = getDb();
  const record: TeamMember = {
    ...item,
    id: item.id || `team-${crypto.randomUUID().slice(0, 8)}`,
  };
  if (!db) {
    const store = getMemoryStore();
    const idx = store.team.findIndex((m) => m.id === record.id);
    if (idx >= 0) store.team[idx] = record;
    else store.team.push(record);
    return record;
  }
  db.prepare(
    "INSERT OR REPLACE INTO team (id, sort_order, json) VALUES (?, ?, ?)"
  ).run(record.id, record.sortOrder, JSON.stringify(record));
  return record;
}

export function deleteTeamMember(id: string): boolean {
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    store.team = store.team.filter((m) => m.id !== id);
    return true;
  }
  db.prepare("DELETE FROM team WHERE id = ?").run(id);
  return true;
}

export function listMedia(): MediaAsset[] {
  const db = getDb();
  if (!db) return [...getMemoryStore().media];
  const rows = db
    .prepare("SELECT json FROM media ORDER BY created_at DESC")
    .all() as { json: string }[];
  return rows.map((r) => JSON.parse(r.json) as MediaAsset);
}

export function addMediaAsset(
  asset: Omit<MediaAsset, "id" | "createdAt">
): MediaAsset {
  const db = getDb();
  const record: MediaAsset = {
    ...asset,
    id: `med-${crypto.randomUUID().slice(0, 8)}`,
    createdAt: new Date().toISOString(),
  };
  if (!db) {
    getMemoryStore().media.unshift(record);
    return record;
  }
  db.prepare(
    "INSERT INTO media (id, created_at, json) VALUES (?, ?, ?)"
  ).run(record.id, record.createdAt, JSON.stringify(record));
  return record;
}

export function deleteMediaAsset(id: string): boolean {
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    store.media = store.media.filter((m) => m.id !== id);
    return true;
  }
  db.prepare("DELETE FROM media WHERE id = ?").run(id);
  return true;
}

export function listPages(): PageContent[] {
  const db = getDb();
  if (!db) return [...getMemoryStore().pages];
  const rows = db.prepare("SELECT json FROM pages").all() as {
    json: string;
  }[];
  return rows.map((r) => JSON.parse(r.json) as PageContent);
}

export function getPageContent(slug: string): PageContent | null {
  const db = getDb();
  if (!db) {
    return getMemoryStore().pages.find((p) => p.slug === slug) ?? null;
  }
  const row = db
    .prepare("SELECT json FROM pages WHERE slug = ?")
    .get(slug) as { json: string } | undefined;
  return row ? (JSON.parse(row.json) as PageContent) : null;
}

export function upsertPageContent(page: PageContent): PageContent {
  const db = getDb();
  const record: PageContent = {
    ...page,
    updatedAt: new Date().toISOString(),
  };
  if (!db) {
    const store = getMemoryStore();
    const idx = store.pages.findIndex((p) => p.slug === record.slug);
    if (idx >= 0) store.pages[idx] = record;
    else store.pages.push(record);
    return record;
  }
  db.prepare("INSERT OR REPLACE INTO pages (slug, json) VALUES (?, ?)").run(
    record.slug,
    JSON.stringify(record)
  );
  return record;
}

export function listEnquiries(): EnquiryItem[] {
  const db = getDb();
  if (!db) return [...getMemoryStore().enquiries];
  const rows = db
    .prepare("SELECT json FROM enquiries ORDER BY created_at DESC")
    .all() as { json: string }[];
  return rows.map((r) => JSON.parse(r.json) as EnquiryItem);
}

export function createEnquiry(
  input: Omit<EnquiryItem, "id" | "status" | "notes" | "createdAt">
): EnquiryItem {
  const db = getDb();
  const record: EnquiryItem = {
    ...input,
    id: `enq-${crypto.randomUUID().slice(0, 8)}`,
    status: "new",
    notes: "",
    createdAt: new Date().toISOString(),
  };
  if (!db) {
    getMemoryStore().enquiries.unshift(record);
    return record;
  }
  db.prepare(
    "INSERT INTO enquiries (id, status, created_at, json) VALUES (?, ?, ?, ?)"
  ).run(record.id, record.status, record.createdAt, JSON.stringify(record));
  return record;
}

export function updateEnquiry(
  id: string,
  patch: { status?: EnquiryStatus; notes?: string }
): EnquiryItem | null {
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    const item = store.enquiries.find((e) => e.id === id);
    if (!item) return null;
    if (patch.status) item.status = patch.status;
    if (typeof patch.notes === "string") item.notes = patch.notes;
    return item;
  }
  const row = db
    .prepare("SELECT json FROM enquiries WHERE id = ?")
    .get(id) as { json: string } | undefined;
  if (!row) return null;
  const current = JSON.parse(row.json) as EnquiryItem;
  const next: EnquiryItem = {
    ...current,
    ...(patch.status ? { status: patch.status } : {}),
    ...(typeof patch.notes === "string" ? { notes: patch.notes } : {}),
  };
  db.prepare("UPDATE enquiries SET status = ?, json = ? WHERE id = ?").run(
    next.status,
    JSON.stringify(next),
    id
  );
  return next;
}

export function deleteEnquiry(id: string): boolean {
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    store.enquiries = store.enquiries.filter((e) => e.id !== id);
    return true;
  }
  db.prepare("DELETE FROM enquiries WHERE id = ?").run(id);
  return true;
}

export function getAgencySnapshot(): AgencySnapshot {
  return {
    settings: getSiteSettings(),
    stats: listStats(),
    services: listServices(),
    projects: listProjects(),
    aiVideos: listAIVideos(),
    testimonials: listTestimonials(),
    team: listTeam(),
    media: listMedia(),
    pages: listPages(),
  };
}
