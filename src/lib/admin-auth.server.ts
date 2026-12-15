import crypto from "node:crypto";

const SESSION_COOKIE = "uks_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours
const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 1000 * 60 * 5; // 5 minutes

type LockState = { count: number; lockedUntil: number };
const failedLogins = new Map<string, LockState>();

function getCredentials() {
  return {
    email: (process.env["ADMIN_EMAIL"] || "admin@uks-interiors.com").trim().toLowerCase(),
    password: process.env["ADMIN_PASSWORD"] || "admin123",
    secret:
      process.env["ADMIN_SESSION_SECRET"] ||
      process.env["SUPABASE_PUBLISHABLE_KEY"] ||
      "uks-interiors-local-admin-secret",
  };
}

function signToken(payload: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(payload).digest("hex");
}

export function createSessionCookie(email: string): string {
  const { secret } = getCredentials();
  const exp = Date.now() + SESSION_TTL_MS;
  const payload = Buffer.from(JSON.stringify({ email, exp })).toString("base64url");
  const sig = signToken(payload, secret);
  const token = `${payload}.${sig}`;
  return `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`;
}

export function clearSessionCookie(): string {
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

export function verifySessionFromCookieHeader(
  cookieHeader: string | null,
): { email: string } | null {
  if (!cookieHeader) return null;
  const match = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${SESSION_COOKIE}=`));
  if (!match) return null;

  const token = match.slice(SESSION_COOKIE.length + 1);
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;

  const { secret } = getCredentials();
  const expected = signToken(payload, secret);
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;

  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8")) as {
      email: string;
      exp: number;
    };
    if (!data.email || typeof data.exp !== "number" || Date.now() > data.exp) {
      return null;
    }
    return { email: data.email };
  } catch {
    return null;
  }
}

export function checkAndRecordLogin(
  emailInput: string,
  passwordInput: string,
): { ok: true; email: string } | { ok: false; error: string } {
  const normalized = emailInput.trim().toLowerCase();
  const now = Date.now();
  const state = failedLogins.get(normalized);

  if (state && state.lockedUntil > now) {
    const mins = Math.ceil((state.lockedUntil - now) / 60000);
    return {
      ok: false,
      error: `Too many failed attempts. Account locked for ${mins} minute(s).`,
    };
  }

  const creds = getCredentials();
  if (normalized === creds.email && passwordInput === creds.password) {
    failedLogins.delete(normalized);
    return { ok: true, email: creds.email };
  }

  const nextCount = (state?.count ?? 0) + 1;
  if (nextCount >= MAX_ATTEMPTS) {
    failedLogins.set(normalized, { count: nextCount, lockedUntil: now + LOCKOUT_MS });
    return {
      ok: false,
      error: "Too many failed attempts. Account locked for 5 minutes.",
    };
  }

  failedLogins.set(normalized, { count: nextCount, lockedUntil: 0 });
  return { ok: false, error: "Invalid email address or password." };
}
