import { initializeApp, getApps, deleteApp, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
  type Auth,
  type User,
} from 'firebase/auth';
import {
  getDatabase,
  ref,
  onValue,
  get,
  set,
  update,
  remove,
  type Database,
} from 'firebase/database';
import {
  DEFAULT_SETTINGS,
  DEFAULT_VAULT_CONFIG,
  FULL_PERMISSIONS,
  ROLE_MAP,
  type ActiveSession,
  type AnnouncementItem,
  type AppSettings,
  type AuditAction,
  type AuditLogEntry,
  type AuthUserProfile,
  type RolePermissions,
  type StaffMember,
  type StaffRoleId,
  type VaultConfig,
} from './types';

/**
 * Isolated public Firebase web configuration (same project, dedicated app name 'ayoubi_drugs').
 * Inlined here so /drugs/ never triggers ../firebase's default app or Analytics initialization.
 */
const DRUGS_FIREBASE_CONFIG = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyAfL6z1wyRAmI07-cDb11cLf1s-6hCSIvM',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'myapp-59c7a.firebaseapp.com',
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL || 'https://myapp-59c7a-default-rtdb.firebaseio.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'myapp-59c7a',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'myapp-59c7a.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '367383957201',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:367383957201:web:3d87ce87ffe814dcfffff0',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-06Z7472FD7',
};

/**
 * Sole Root Administrator email for /drugs/ — matches drugs-database.rules.json.
 */
const ROOT_ADMIN_EMAIL = 'tafteshok@gmail.com';
const APP_NAME = 'ayoubi_drugs';
const STAFF_EMAIL_DOMAIN = 'drugs.ayoubi.site';

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Database | null = null;

function ensureFirebase(): { app: FirebaseApp; auth: Auth; db: Database } | null {
  if (app && auth && db) return { app, auth, db };
  try {
    app = getApps().find((a) => a.name === APP_NAME) || initializeApp(DRUGS_FIREBASE_CONFIG, APP_NAME);
    auth = getAuth(app);
    db = getDatabase(app);
    return { app, auth, db };
  } catch (err) {
    console.warn('Drugs Firebase init failed:', err);
    return null;
  }
}

export function isRootAdminEmail(email?: string | null): boolean {
  return !!email && email.trim().toLowerCase() === ROOT_ADMIN_EMAIL;
}

export function normalizeUsername(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[^a-z0-9._-]/g, '');
}

export function loginIdToEmail(loginId: string): string {
  const clean = loginId.trim().toLowerCase();
  if (clean.includes('@')) return clean;
  return `${normalizeUsername(clean) || clean}@${STAFF_EMAIL_DOMAIN}`;
}

export function toStaffAuthPassword(cleanUsername: string, rawPassword: string): string {
  if (rawPassword.length >= 6) return rawPassword;
  return `adp:${cleanUsername}:${rawPassword}`;
}

export function generateId(prefix: string): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().slice(0, 12)
      : Math.random().toString(36).slice(2, 12);
  return `${prefix}_${Date.now()}_${rand}`;
}

export function getDeviceLabel(): string {
  if (typeof navigator === 'undefined') return 'Unknown Device';
  const ua = navigator.userAgent;
  const os = /Android/i.test(ua)
    ? 'Android'
    : /iPhone|iPad|iPod/i.test(ua)
      ? 'iOS'
      : /Windows/i.test(ua)
        ? 'Windows'
        : /Mac OS X/i.test(ua)
          ? 'macOS'
          : /Linux/i.test(ua)
            ? 'Linux'
            : 'Device';
  const browser = /Edg\//i.test(ua)
    ? 'Edge'
    : /Chrome\//i.test(ua) && !/Edg\//i.test(ua)
      ? 'Chrome'
      : /Firefox\//i.test(ua)
        ? 'Firefox'
        : /Safari\//i.test(ua) && !/Chrome\//i.test(ua)
          ? 'Safari'
          : 'Browser';
  return `${os} · ${browser}`;
}

/**
 * Validates that an endpoint URL uses strictly http: or https: (never javascript:, data:, vbscript:, etc.).
 */
export function sanitizeEndpointUrl(raw: string, requireHttps = false): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const u = new URL(trimmed);
    if (requireHttps) {
      if (u.protocol !== 'https:') return '';
    } else if (u.protocol !== 'http:' && u.protocol !== 'https:') {
      return '';
    }
    return u.toString().replace(/\/+$/, '');
  } catch {
    return '';
  }
}

export function isWithinShift(startHour?: number | null, endHour?: number | null): boolean {
  if (startHour === null || startHour === undefined || endHour === null || endHour === undefined) {
    return true;
  }
  const nowHour = new Date().getHours();
  if (startHour === endHour) return true;
  if (startHour < endHour) {
    return nowHour >= startHour && nowHour < endHour;
  }
  // Overnight shift (e.g., 20 -> 6)
  return nowHour >= startHour || nowHour < endHour;
}

export function subscribeAuth(cb: (user: User | null) => void): () => void {
  const fb = ensureFirebase();
  if (!fb) {
    cb(null);
    return () => {};
  }
  return onAuthStateChanged(fb.auth, cb);
}

export async function getFreshIdToken(): Promise<string | null> {
  const fb = ensureFirebase();
  if (!fb?.auth.currentUser) return null;
  try {
    return await fb.auth.currentUser.getIdToken(false);
  } catch {
    return null;
  }
}

export async function signInWithId(loginId: string, password: string): Promise<User> {
  const fb = ensureFirebase();
  if (!fb) throw new Error('unavailable');
  const trimmed = loginId.trim().toLowerCase();
  const isEmail = trimmed.includes('@');
  const email = loginIdToEmail(trimmed);
  const authPw = isEmail ? password : toStaffAuthPassword(normalizeUsername(trimmed), password);
  const res = await signInWithEmailAndPassword(fb.auth, email, authPw);
  return res.user;
}

export async function signInWithGooglePopup(): Promise<User> {
  const fb = ensureFirebase();
  if (!fb) throw new Error('unavailable');
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const res = await signInWithPopup(fb.auth, provider);
  return res.user;
}

export async function sendResetEmail(email: string): Promise<void> {
  const fb = ensureFirebase();
  if (!fb) throw new Error('unavailable');
  await sendPasswordResetEmail(fb.auth, email.trim().toLowerCase());
}

export async function signOutDrugs(): Promise<void> {
  const fb = ensureFirebase();
  if (!fb) return;
  await signOut(fb.auth);
}

function normalizePermissions(role: StaffRoleId, raw?: Partial<RolePermissions>): RolePermissions {
  const base = ROLE_MAP[role]?.defaultPermissions || ROLE_MAP.viewer.defaultPermissions;
  return {
    canLaunchWorkspace: raw?.canLaunchWorkspace ?? base.canLaunchWorkspace,
    canEmbeddedView: raw?.canEmbeddedView ?? base.canEmbeddedView,
    canSales: raw?.canSales ?? base.canSales,
    canInventory: raw?.canInventory ?? base.canInventory,
    canPurchasing: raw?.canPurchasing ?? base.canPurchasing,
    canFinance: raw?.canFinance ?? base.canFinance,
    canReports: raw?.canReports ?? base.canReports,
    canExport: raw?.canExport ?? base.canExport,
    canViewAudit: raw?.canViewAudit ?? base.canViewAudit,
    canManageSessions: raw?.canManageSessions ?? base.canManageSessions,
  };
}

export type ResolveResult =
  | { ok: true; profile: AuthUserProfile }
  | { ok: false; reason: 'blocked' | 'unauthorized' | 'locked' | 'shift'; message?: string };

export async function resolveUserAccess(user: User): Promise<ResolveResult> {
  const email = (user.email || '').trim().toLowerCase();
  if (isRootAdminEmail(email)) {
    return {
      ok: true,
      profile: {
        uid: user.uid,
        username: email.split('@')[0] || 'admin',
        email,
        name: user.displayName || 'Administrator',
        isRootAdmin: true,
        role: 'root_admin',
        active: true,
        sessionVersion: 1,
        permissions: { ...FULL_PERMISSIONS },
      },
    };
  }

  const fb = ensureFirebase();
  if (!fb) return { ok: false, reason: 'unauthorized' };

  try {
    const [staffSnap, lockSnap, lockMsgSnap] = await Promise.all([
      get(ref(fb.db, `drugs/staff_by_uid/${user.uid}`)),
      get(ref(fb.db, 'drugs/vault/systemLocked')).catch(() => null),
      get(ref(fb.db, 'drugs/vault/lockMessage')).catch(() => null),
    ]);

    if (!staffSnap.exists()) {
      return { ok: false, reason: 'unauthorized' };
    }

    const data = staffSnap.val() as StaffMember;
    if (data.active !== true) {
      return { ok: false, reason: 'blocked', message: data.blockedReason || undefined };
    }

    if (lockSnap && lockSnap.exists() && lockSnap.val() === true) {
      return { ok: false, reason: 'locked', message: String(lockMsgSnap?.val() || '') };
    }

    if (!isWithinShift(data.shiftStartHour, data.shiftEndHour)) {
      return { ok: false, reason: 'shift' };
    }

    const role: StaffRoleId = ROLE_MAP[data.role] ? data.role : 'viewer';
    const perms = normalizePermissions(role, data.permissions);
    return {
      ok: true,
      profile: {
        uid: user.uid,
        username: data.username || email.replace(`@${STAFF_EMAIL_DOMAIN}`, ''),
        email: data.email || email,
        name: data.name || data.username || 'User',
        isRootAdmin: false,
        role,
        active: true,
        sessionVersion: Number(data.sessionVersion || 1),
        permissions: perms,
        shiftStartHour: data.shiftStartHour ?? null,
        shiftEndHour: data.shiftEndHour ?? null,
      },
    };
  } catch {
    return { ok: false, reason: 'unauthorized' };
  }
}

export async function recordAudit(
  profile: AuthUserProfile,
  action: AuditAction,
  opts?: { targetName?: string; detail?: string }
): Promise<void> {
  const fb = ensureFirebase();
  if (!fb) return;
  const id = generateId('log');
  const entry: AuditLogEntry = {
    id,
    action,
    actorUid: profile.uid,
    actorName: profile.name,
    actorUsername: profile.username,
    actorRole: profile.role,
    targetName: opts?.targetName || '',
    detail: opts?.detail || '',
    deviceLabel: getDeviceLabel(),
    timestamp: Date.now(),
  };
  try {
    await set(ref(fb.db, `drugs/audit_logs/${id}`), entry);
  } catch {
    // Non-fatal if rules not yet published
  }
}

export async function registerActiveSession(profile: AuthUserProfile, sessionId: string): Promise<void> {
  const fb = ensureFirebase();
  if (!fb) return;
  const payload: ActiveSession = {
    uid: profile.uid,
    sessionId,
    name: profile.name,
    username: profile.username,
    role: profile.role,
    deviceLabel: getDeviceLabel(),
    startedAt: Date.now(),
    lastSeenAt: Date.now(),
    revoked: false,
  };
  try {
    await set(ref(fb.db, `drugs/sessions/${profile.uid}`), payload);
    if (!profile.isRootAdmin) {
      // Best effort: admin sees last login via session table as well
      await update(ref(fb.db, `drugs/staff_by_uid/${profile.uid}`), { lastLoginAt: Date.now() }).catch(() => {});
    }
  } catch {
    // Ignore silently when read-only rules disallow staff writing staff_by_uid
  }
}

export async function heartbeatSession(uid: string, sessionId: string): Promise<void> {
  const fb = ensureFirebase();
  if (!fb) return;
  try {
    await update(ref(fb.db, `drugs/sessions/${uid}`), {
      sessionId,
      lastSeenAt: Date.now(),
    });
  } catch {
    // ignore
  }
}

export async function clearOwnSession(uid: string): Promise<void> {
  const fb = ensureFirebase();
  if (!fb) return;
  try {
    await remove(ref(fb.db, `drugs/sessions/${uid}`));
  } catch {
    // ignore
  }
}

/**
 * Watches current user's active flag, sessionVersion, global kill switch, and session revocation.
 * Immediately calls onForceLogout() if Admin blocks the account, kicks the session, or locks the system.
 */
export function subscribeSecurityGuard(
  profile: AuthUserProfile,
  sessionId: string,
  onForceLogout: (reason: 'blocked' | 'locked' | 'revoked') => void
): () => void {
  const fb = ensureFirebase();
  if (!fb) return () => {};

  const unsubs: Array<() => void> = [];

  if (!profile.isRootAdmin) {
    unsubs.push(
      onValue(ref(fb.db, `drugs/staff_by_uid/${profile.uid}`), (snap) => {
        if (!snap.exists()) {
          onForceLogout('blocked');
          return;
        }
        const data = snap.val() as StaffMember;
        if (data.active !== true) {
          onForceLogout('blocked');
          return;
        }
        if (Number(data.sessionVersion || 1) !== profile.sessionVersion) {
          onForceLogout('revoked');
        }
      })
    );

    unsubs.push(
      onValue(ref(fb.db, 'drugs/vault/systemLocked'), (snap) => {
        if (snap.exists() && snap.val() === true) {
          onForceLogout('locked');
        }
      })
    );
  }

  unsubs.push(
    onValue(ref(fb.db, `drugs/sessions/${profile.uid}`), (snap) => {
      if (!snap.exists()) return;
      const s = snap.val() as ActiveSession;
      if (s.revoked === true || (s.sessionId && s.sessionId !== sessionId && !profile.isRootAdmin)) {
        onForceLogout('revoked');
      }
    })
  );

  return () => unsubs.forEach((fn) => fn());
}

/**
 * Live subscriptions for portal data scoped to the user's real permissions.
 */
export function subscribePortalData(
  profile: AuthUserProfile,
  handlers: {
    onSettings: (s: AppSettings) => void;
    onVaultMeta: (v: Partial<VaultConfig>) => void;
    onAnnouncements: (items: AnnouncementItem[]) => void;
    onStaff?: (list: StaffMember[]) => void;
    onSessions?: (list: ActiveSession[]) => void;
    onAudit?: (list: AuditLogEntry[]) => void;
  }
): () => void {
  const fb = ensureFirebase();
  if (!fb) return () => {};
  const unsubs: Array<() => void> = [];

  unsubs.push(
    onValue(
      ref(fb.db, 'drugs/settings'),
      (snap) => {
        if (snap.exists()) {
          handlers.onSettings({ ...DEFAULT_SETTINGS, ...(snap.val() as Partial<AppSettings>) });
        } else {
          handlers.onSettings(DEFAULT_SETTINGS);
        }
      },
      () => {}
    )
  );

  if (profile.isRootAdmin) {
    unsubs.push(
      onValue(
        ref(fb.db, 'drugs/vault'),
        (snap) => {
          handlers.onVaultMeta(snap.exists() ? (snap.val() as Partial<VaultConfig>) : DEFAULT_VAULT_CONFIG);
        },
        () => {}
      )
    );
  } else {
    // Non-admins only read public-to-authenticated vault metadata fields permitted by RTDB rules
    const metaFields: Array<keyof VaultConfig> = [
      'systemLocked',
      'lockMessage',
      'idleLockMinutes',
      'watermarkEnabled',
      'mode',
      'allowDirectLan',
    ];
    let currentMeta: Partial<VaultConfig> = { ...DEFAULT_VAULT_CONFIG };
    metaFields.forEach((field) => {
      unsubs.push(
        onValue(
          ref(fb.db, `drugs/vault/${field}`),
          (snap) => {
            currentMeta = { ...currentMeta, [field]: snap.val() };
            handlers.onVaultMeta(currentMeta);
          },
          () => {}
        )
      );
    });
    if (profile.permissions.canLaunchWorkspace) {
      unsubs.push(
        onValue(
          ref(fb.db, 'drugs/vault/proxyOrigin'),
          (snap) => {
            currentMeta = { ...currentMeta, proxyOrigin: String(snap.val() || '') };
            handlers.onVaultMeta(currentMeta);
          },
          () => {}
        )
      );
    }
  }

  unsubs.push(
    onValue(
      ref(fb.db, 'drugs/announcements'),
      (snap) => {
        const val = snap.val() as Record<string, AnnouncementItem> | null;
        if (!val || typeof val !== 'object') {
          handlers.onAnnouncements([]);
          return;
        }
        const list = Object.values(val)
          .filter((v): v is AnnouncementItem => !!v && typeof v === 'object' && !!v.id)
          .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        handlers.onAnnouncements(list);
      },
      () => {}
    )
  );

  if (handlers.onStaff && (profile.isRootAdmin || profile.permissions.canManageSessions)) {
    unsubs.push(
      onValue(
        ref(fb.db, 'drugs/staff_by_uid'),
        (snap) => {
          const val = snap.val() as Record<string, StaffMember> | null;
          if (!val || typeof val !== 'object') {
            handlers.onStaff?.([]);
            return;
          }
          const list = Object.values(val)
            .filter((v): v is StaffMember => !!v && typeof v === 'object' && !!v.uid)
            .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
          handlers.onStaff?.(list);
        },
        () => {}
      )
    );
  }

  if (handlers.onSessions && (profile.isRootAdmin || profile.permissions.canManageSessions)) {
    unsubs.push(
      onValue(
        ref(fb.db, 'drugs/sessions'),
        (snap) => {
          const val = snap.val() as Record<string, ActiveSession> | null;
          if (!val || typeof val !== 'object') {
            handlers.onSessions?.([]);
            return;
          }
          const list = Object.values(val)
            .filter((v): v is ActiveSession => !!v && typeof v === 'object' && !!v.uid && v.revoked !== true)
            .sort((a, b) => (b.lastSeenAt || 0) - (a.lastSeenAt || 0));
          handlers.onSessions?.(list);
        },
        () => {}
      )
    );
  }

  if (handlers.onAudit && (profile.isRootAdmin || profile.permissions.canViewAudit)) {
    unsubs.push(
      onValue(
        ref(fb.db, 'drugs/audit_logs'),
        (snap) => {
          const val = snap.val() as Record<string, AuditLogEntry> | null;
          if (!val || typeof val !== 'object') {
            handlers.onAudit?.([]);
            return;
          }
          const list = Object.values(val)
            .filter((v): v is AuditLogEntry => !!v && typeof v === 'object' && !!v.id)
            .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
            .slice(0, 400);
          handlers.onAudit?.(list);
        },
        () => {}
      )
    );
  }

  return () => unsubs.forEach((fn) => fn());
}

/**
 * Fetches the protected workspace launch URL strictly into React memory at launch time.
 * Never persisted to localStorage, sessionStorage, or logged to console.
 */
export async function fetchAuthorizedGatewayTarget(
  profile: AuthUserProfile,
  vaultMeta: Partial<VaultConfig>
): Promise<{ url: string; mode: 'proxy' | 'lan_handoff' } | null> {
  if (!profile.isRootAdmin && !profile.permissions.canLaunchWorkspace) return null;
  const fb = ensureFirebase();
  if (!fb) return null;

  const mode = vaultMeta.mode === 'lan_handoff' ? 'lan_handoff' : 'proxy';
  if (mode === 'proxy') {
    const proxySnap = await get(ref(fb.db, 'drugs/vault/proxyOrigin')).catch(() => null);
    const cleanProxy = sanitizeEndpointUrl(String(proxySnap?.val() || vaultMeta.proxyOrigin || ''), true);
    if (cleanProxy) {
      return { url: cleanProxy, mode: 'proxy' };
    }
    // Fallback to LAN handoff only if admin enabled allowDirectLan
    if (profile.isRootAdmin || vaultMeta.allowDirectLan === true) {
      const directSnap = await get(ref(fb.db, 'drugs/vault/directEndpoint')).catch(() => null);
      const cleanDirect = sanitizeEndpointUrl(String(directSnap?.val() || ''), false);
      if (cleanDirect) return { url: cleanDirect, mode: 'lan_handoff' };
    }
    return null;
  }

  // LAN handoff mode
  if (!profile.isRootAdmin && vaultMeta.allowDirectLan !== true) return null;
  const directSnap = await get(ref(fb.db, 'drugs/vault/directEndpoint')).catch(() => null);
  const cleanDirect = sanitizeEndpointUrl(String(directSnap?.val() || ''), false);
  if (!cleanDirect) return null;
  return { url: cleanDirect, mode: 'lan_handoff' };
}

/**
 * Admin-only: Create a new staff user with username + password via a secondary temporary Firebase App
 * so the Admin stays logged in uninterrupted. No plaintext password is ever stored in RTDB.
 */
export async function createStaffAccount(params: {
  name: string;
  username: string;
  password: string;
  phone?: string;
  note?: string;
  role: StaffRoleId;
  permissions: RolePermissions;
  shiftStartHour?: number | null;
  shiftEndHour?: number | null;
}): Promise<StaffMember> {
  const cleanUser = normalizeUsername(params.username);
  if (!cleanUser || cleanUser.length < 2) {
    throw new Error('Username must be at least 2 characters (a-z, 0-9).');
  }
  if (!params.password || params.password.length < 3) {
    throw new Error('Password must be at least 3 characters.');
  }

  const fb = ensureFirebase();
  if (!fb) throw new Error('Firebase unavailable');

  const authEmail = loginIdToEmail(cleanUser);
  const authPw = toStaffAuthPassword(cleanUser, params.password);
  const tempApp = initializeApp(DRUGS_FIREBASE_CONFIG, `drugs_creator_${Date.now()}`);
  try {
    const tempAuth = getAuth(tempApp);
    const cred = await createUserWithEmailAndPassword(tempAuth, authEmail, authPw);
    const member: StaffMember = {
      uid: cred.user.uid,
      username: cleanUser,
      email: authEmail,
      name: params.name.trim() || cleanUser,
      phone: (params.phone || '').trim(),
      note: (params.note || '').trim(),
      role: params.role,
      active: true,
      sessionVersion: 1,
      permissions: { ...params.permissions },
      shiftStartHour: params.shiftStartHour ?? null,
      shiftEndHour: params.shiftEndHour ?? null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    await signOut(tempAuth).catch(() => {});
    await set(ref(fb.db, `drugs/staff_by_uid/${member.uid}`), member);
    return member;
  } finally {
    await deleteApp(tempApp).catch(() => {});
  }
}

export async function updateStaffMember(member: StaffMember): Promise<void> {
  const fb = ensureFirebase();
  if (!fb) throw new Error('Firebase unavailable');
  await set(ref(fb.db, `drugs/staff_by_uid/${member.uid}`), {
    ...member,
    updatedAt: Date.now(),
  });
}

export async function setStaffBlocked(
  member: StaffMember,
  blocked: boolean,
  reason?: string
): Promise<void> {
  const fb = ensureFirebase();
  if (!fb) throw new Error('Firebase unavailable');
  const nextVersion = (Number(member.sessionVersion) || 1) + 1;
  await update(ref(fb.db, `drugs/staff_by_uid/${member.uid}`), {
    active: !blocked,
    sessionVersion: nextVersion,
    blockedReason: blocked ? (reason || '').trim() : '',
    blockedAt: blocked ? Date.now() : null,
    updatedAt: Date.now(),
  });
  if (blocked) {
    await update(ref(fb.db, `drugs/sessions/${member.uid}`), { revoked: true }).catch(() => {});
  }
}

export async function revokeStaffSession(uid: string, currentSessionVersion = 1): Promise<void> {
  const fb = ensureFirebase();
  if (!fb) throw new Error('Firebase unavailable');
  await update(ref(fb.db, `drugs/sessions/${uid}`), { revoked: true }).catch(() => {});
  await update(ref(fb.db, `drugs/staff_by_uid/${uid}`), {
    sessionVersion: currentSessionVersion + 1,
    updatedAt: Date.now(),
  }).catch(() => {});
}

export async function deleteStaffRecord(uid: string): Promise<void> {
  const fb = ensureFirebase();
  if (!fb) throw new Error('Firebase unavailable');
  await remove(ref(fb.db, `drugs/sessions/${uid}`)).catch(() => {});
  await remove(ref(fb.db, `drugs/staff_by_uid/${uid}`));
}

export async function saveVaultSettings(
  vault: VaultConfig,
  settings: AppSettings,
  adminEmail: string
): Promise<void> {
  const fb = ensureFirebase();
  if (!fb) throw new Error('Firebase unavailable');
  const cleanVault: VaultConfig = {
    mode: vault.mode === 'lan_handoff' ? 'lan_handoff' : 'proxy',
    proxyOrigin: sanitizeEndpointUrl(vault.proxyOrigin || '', true),
    directEndpoint: sanitizeEndpointUrl(vault.directEndpoint || '', false),
    allowDirectLan: vault.allowDirectLan === true,
    systemLocked: vault.systemLocked === true,
    lockMessage: (vault.lockMessage || '').trim(),
    idleLockMinutes: Math.max(0, Math.min(120, Number(vault.idleLockMinutes) || 0)),
    watermarkEnabled: vault.watermarkEnabled !== false,
    updatedAt: Date.now(),
    updatedBy: adminEmail,
  };
  await set(ref(fb.db, 'drugs/vault'), cleanVault);
  await set(ref(fb.db, 'drugs/settings'), {
    portalName: settings.portalName.trim() || DEFAULT_SETTINGS.portalName,
    organizationName: settings.organizationName.trim() || DEFAULT_SETTINGS.organizationName,
  });
}

export async function toggleSystemKillSwitch(locked: boolean, message: string): Promise<void> {
  const fb = ensureFirebase();
  if (!fb) throw new Error('Firebase unavailable');
  await update(ref(fb.db, 'drugs/vault'), {
    systemLocked: locked,
    lockMessage: message.trim(),
    updatedAt: Date.now(),
  });
}

export async function postAnnouncement(
  title: string,
  body: string,
  authorName: string
): Promise<AnnouncementItem> {
  const fb = ensureFirebase();
  if (!fb) throw new Error('Firebase unavailable');
  const item: AnnouncementItem = {
    id: generateId('ann'),
    title: title.trim(),
    body: body.trim(),
    createdAt: Date.now(),
    createdByName: authorName,
  };
  await set(ref(fb.db, `drugs/announcements/${item.id}`), item);
  return item;
}

export async function deleteAnnouncement(id: string): Promise<void> {
  const fb = ensureFirebase();
  if (!fb) throw new Error('Firebase unavailable');
  await remove(ref(fb.db, `drugs/announcements/${id}`));
}

export async function clearAllAuditLogs(): Promise<void> {
  const fb = ensureFirebase();
  if (!fb) throw new Error('Firebase unavailable');
  await remove(ref(fb.db, 'drugs/audit_logs'));
}
