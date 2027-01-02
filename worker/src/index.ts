export interface Env {
  TURNSTILE_SECRET_KEY: string;
  SESSION_SIGNING_SECRET: string;
  PROTECTED_EMAIL?: string;
  PROTECTED_WHATSAPP?: string;
  PROTECTED_WHATSAPP_DIGITS?: string;
  ALLOWED_ORIGINS?: string;
  PRIVATE_ASSETS: R2Bucket;
}

const COOKIE_NAME = "portfolio_verified";
const COOKIE_TTL_SEC = 30 * 60; // 30 minutes
const VERIFY_LIMIT = { max: 10, windowMs: 15 * 60 * 1000 };
const DATA_LIMIT = { max: 60, windowMs: 15 * 60 * 1000 };

const ALLOWED_CREDENTIALS = new Map<string, string>([
  ["cloudcamp-2026-certificate.jpg", "image/jpeg"],
  ["cloudcamp-2026-mediguard-card.jpg", "image/jpeg"],
  ["mediguard-pitch-script.jpg", "image/jpeg"],
  ["bncc-cadetship-certificate.png", "image/png"],
  ["udemy-100-days-python.png", "image/png"],
  ["coursera-supervised-ml.png", "image/png"],
]);

// Best-effort per-isolate sliding-window limiter (pair with Cloudflare WAF Rate Limiting for global limits)
const buckets = new Map<string, number[]>();

function checkRateLimit(key: string, limit: { max: number; windowMs: number }) {
  const now = Date.now();
  const entries = (buckets.get(key) || []).filter((t) => now - t < limit.windowMs);
  if (entries.length >= limit.max) {
    buckets.set(key, entries);
    return { allowed: false, retryAfter: Math.max(Math.ceil((entries[0] + limit.windowMs - now) / 1000), 1) };
  }
  entries.push(now);
  buckets.set(key, entries);
  return { allowed: true, retryAfter: 0 };
}

function getCorsHeaders(req: Request, env: Env): Record<string, string> {
  const origin = req.headers.get("Origin") || "";
  const allowed = (env.ALLOWED_ORIGINS || "https://dibyasarothi.is-a.dev,https://client-forge-b9e12.web.app")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (allowed.includes(origin)) {
    return {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Credentials": "true",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      Vary: "Origin",
    };
  }
  return {};
}

function baseHeaders(req: Request, env: Env): Headers {
  const h = new Headers({
    "Cache-Control": "private, no-store, max-age=0",
    "X-Robots-Tag": "noindex, nofollow",
    ...getCorsHeaders(req, env),
  });
  return h;
}

function jsonResponse(req: Request, env: Env, status: number, body: unknown, extra?: Record<string, string>) {
  const h = baseHeaders(req, env);
  h.set("Content-Type", "application/json; charset=utf-8");
  if (extra) for (const [k, v] of Object.entries(extra)) h.set(k, v);
  return new Response(JSON.stringify(body), { status, headers: h });
}

function b64url(bytes: ArrayBuffer): string {
  const arr = new Uint8Array(bytes);
  let str = "";
  for (const b of arr) str += String.fromCharCode(b);
  return btoa(str).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

async function signToken(expSec: number, secret: string): Promise<string> {
  const key = await importHmacKey(secret);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(String(expSec)));
  return b64url(sig);
}

async function verifyCookie(req: Request, env: Env): Promise<boolean> {
  if (!env.SESSION_SIGNING_SECRET) return false;
  const cookieHeader = req.headers.get("Cookie") || "";
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]+)`));
  if (!match) return false;
  const parts = decodeURIComponent(match[1]).split(".");
  if (parts.length !== 2) return false;
  const exp = Number(parts[0]);
  if (!Number.isFinite(exp) || exp * 1000 <= Date.now()) return false;
  const expected = await signToken(exp, env.SESSION_SIGNING_SECRET);
  if (parts[1].length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ parts[1].charCodeAt(i);
  return diff === 0;
}

function getProtectedPayload(env: Env, origin: string) {
  return {
    email: env.PROTECTED_EMAIL || "dibyasarothidibya@gmail.com",
    whatsapp: env.PROTECTED_WHATSAPP || "+880 1704 909232",
    whatsappDigits: env.PROTECTED_WHATSAPP_DIGITS || "8801704909232",
    academics: [
      { label: "IELTS Academic · 2025", score: "7.0", detail: "Overall Band Score · IDP / British Council" },
      { label: "HSC Science · 2025", score: "5.00", detail: "GPA 5.00 / 5.00 · Dhaka Board" },
      { label: "SSC Science · 2023", score: "5.00", detail: "Golden GPA 5.00 / 5.00 · Dhaka Board" },
    ],
    resumeUrl: `${origin}/api/resume`,
    documents: Array.from(ALLOWED_CREDENTIALS.keys()).map((name) => ({
      url: `${origin}/api/credentials/${name}`,
      caption: name
        .replace(/\.(jpg|png)$/, "")
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase()),
    })),
  };
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    const pathname = url.pathname.replace(/\/+$/, "") || "/";
    const ip = req.headers.get("CF-Connecting-IP") || "unknown";

    if (req.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: baseHeaders(req, env) });
    }

    // POST /api/verify
    if (pathname === "/api/verify" && req.method === "POST") {
      const rl = checkRateLimit(`verify:${ip}`, VERIFY_LIMIT);
      if (!rl.allowed) {
        return jsonResponse(
          req,
          env,
          429,
          { error: "Too many verification attempts. Please try again later." },
          { "Retry-After": String(rl.retryAfter) }
        );
      }

      if (!env.TURNSTILE_SECRET_KEY || !env.SESSION_SIGNING_SECRET) {
        return jsonResponse(req, env, 503, { error: "Verification service is not configured yet." });
      }

      let token = "";
      try {
        const body = (await req.json()) as { token?: string };
        token = typeof body?.token === "string" ? body.token.trim() : "";
      } catch {
        return jsonResponse(req, env, 400, { error: "Invalid JSON body." });
      }
      if (!token) {
        return jsonResponse(req, env, 400, { error: "Missing Turnstile verification token." });
      }

      const form = new URLSearchParams();
      form.append("secret", env.TURNSTILE_SECRET_KEY);
      form.append("response", token);
      if (ip !== "unknown") form.append("remoteip", ip);

      const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        body: form,
      });
      const result = (await verifyRes.json()) as { success?: boolean };
      if (!result.success) {
        return jsonResponse(req, env, 403, { error: "Verification failed. Please complete the challenge again." });
      }

      const exp = Math.floor(Date.now() / 1000) + COOKIE_TTL_SEC;
      const sig = await signToken(exp, env.SESSION_SIGNING_SECRET);
      return jsonResponse(
        req,
        env,
        200,
        { verified: true, data: getProtectedPayload(env, url.origin) },
        {
          "Set-Cookie": `${COOKIE_NAME}=${exp}.${sig}; HttpOnly; Secure; SameSite=None; Path=/; Max-Age=${COOKIE_TTL_SEC}`,
        }
      );
    }

    // Rate limit read endpoints
    const rl = checkRateLimit(`data:${ip}`, DATA_LIMIT);
    if (!rl.allowed) {
      return jsonResponse(req, env, 429, { error: "Too many requests. Please slow down." }, { "Retry-After": String(rl.retryAfter) });
    }

    // GET /api/protected
    if (pathname === "/api/protected" && req.method === "GET") {
      if (!(await verifyCookie(req, env))) {
        return jsonResponse(req, env, 401, { error: "Verification required." });
      }
      return jsonResponse(req, env, 200, getProtectedPayload(env, url.origin));
    }

    // GET /api/resume
    if (pathname === "/api/resume" && req.method === "GET") {
      if (!(await verifyCookie(req, env))) {
        return jsonResponse(req, env, 401, { error: "Verification required." });
      }
      const obj = await env.PRIVATE_ASSETS.get("Dibya-Sarothi-Simanta-Resume.pdf");
      if (!obj) return jsonResponse(req, env, 404, { error: "Resume not found." });
      const h = baseHeaders(req, env);
      h.set("Content-Type", "application/pdf");
      h.set("Content-Disposition", 'inline; filename="Dibya-Sarothi-Simanta-Resume.pdf"');
      return new Response(obj.body, { status: 200, headers: h });
    }

    // GET /api/credentials/:filename
    if (pathname.startsWith("/api/credentials/") && req.method === "GET") {
      if (!(await verifyCookie(req, env))) {
        return jsonResponse(req, env, 401, { error: "Verification required." });
      }
      const filename = pathname.slice("/api/credentials/".length);
      const mime = ALLOWED_CREDENTIALS.get(filename);
      if (!mime) return jsonResponse(req, env, 404, { error: "Document not found." });
      const obj = await env.PRIVATE_ASSETS.get(`credentials/${filename}`);
      if (!obj) return jsonResponse(req, env, 404, { error: "Document not found." });
      const h = baseHeaders(req, env);
      h.set("Content-Type", mime);
      return new Response(obj.body, { status: 200, headers: h });
    }

    return jsonResponse(req, env, 404, { error: "Not found." });
  },
};
