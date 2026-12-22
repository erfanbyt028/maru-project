export const ADMIN_COOKIE = "maru_admin";
const MAX_AGE_MS = 12 * 60 * 60 * 1000;

function sessionSecret() {
  return process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || "";
}

function toHex(buffer: ArrayBuffer) {
  return [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function fromHex(hex: string) {
  const pairs = hex.match(/.{2}/g);
  if (!pairs) return new Uint8Array();
  return new Uint8Array(pairs.map((pair) => Number.parseInt(pair, 16)));
}

async function hmacKey(usages: KeyUsage[]) {
  return crypto.subtle.importKey("raw", new TextEncoder().encode(sessionSecret()), { name: "HMAC", hash: "SHA-256" }, false, usages);
}

export function adminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && sessionSecret());
}

export async function createSessionToken() {
  const payload = String(Date.now() + MAX_AGE_MS);
  const key = await hmacKey(["sign"]);
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return `${payload}.${toHex(signature)}`;
}

export async function verifySessionToken(token: string | undefined | null) {
  if (!token || !sessionSecret()) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || signature.length !== 64) return false;
  const expires = Number(payload);
  if (!Number.isFinite(expires) || expires < Date.now()) return false;
  const key = await hmacKey(["verify"]);
  const bytes = fromHex(signature);
  if (bytes.length !== 32) return false;
  return crypto.subtle.verify("HMAC", key, bytes, new TextEncoder().encode(payload));
}

async function sha256(value: string) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)));
}

export async function secretsMatch(input: string, expected: string) {
  const [left, right] = await Promise.all([sha256(input), sha256(expected)]);
  let diff = 0;
  for (let index = 0; index < left.length; index += 1) diff |= left[index] ^ right[index];
  return diff === 0;
}

export const sessionCookie = {
  name: ADMIN_COOKIE,
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: MAX_AGE_MS / 1000,
};
