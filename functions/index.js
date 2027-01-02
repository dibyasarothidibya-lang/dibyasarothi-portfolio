const { onRequest } = require("firebase-functions/v2/https");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const COOKIE_NAME = "portfolio_verified";
const COOKIE_TTL_SEC = 30 * 60; // 30 minutes
const VERIFY_LIMIT = { max: 10, windowMs: 15 * 60 * 1000 };
const DATA_LIMIT = { max: 60, windowMs: 15 * 60 * 1000 };

// In-memory sliding-window rate limiter per IP (per function instance)
const buckets = new Map();

function checkRateLimit(key, limit) {
  const now = Date.now();
  const entries = (buckets.get(key) || []).filter((t) => now - t < limit.windowMs);
  if (entries.length >= limit.max) {
    const retryAfter = Math.ceil((entries[0] + limit.windowMs - now) / 1000);
    buckets.set(key, entries);
    return { allowed: false, retryAfter: Math.max(retryAfter, 1) };
  }
  entries.push(now);
  buckets.set(key, entries);
  return { allowed: true, retryAfter: 0 };
}

function getClientIp(req) {
  const xff = req.headers["x-forwarded-for"];
  if (typeof xff === "string" && xff.length > 0) return xff.split(",")[0].trim();
  return req.ip || "unknown";
}

function getSecret() {
  return process.env.SESSION_SIGNING_SECRET || "";
}

function signToken(expSec, secret) {
  return crypto.createHmac("sha256", secret).update(String(expSec)).digest("base64url");
}

function parseCookies(header) {
  const out = {};
  if (!header || typeof header !== "string") return out;
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
  }
  return out;
}

function isCookieValid(req) {
  const secret = getSecret();
  if (!secret) return false;
  const cookies = parseCookies(req.headers.cookie);
  const raw = cookies[COOKIE_NAME];
  if (!raw || !raw.includes(".")) return false;
  const [expStr, sig] = raw.split(".");
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp * 1000 <= Date.now()) return false;
  const expected = signToken(exp, secret);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function setNoCacheHeaders(res) {
  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
}

const ALLOWED_CREDENTIALS = new Map([
  ["cloudcamp-2026-certificate.jpg", "image/jpeg"],
  ["cloudcamp-2026-mediguard-card.jpg", "image/jpeg"],
  ["mediguard-pitch-script.jpg", "image/jpeg"],
  ["bncc-cadetship-certificate.png", "image/png"],
  ["udemy-100-days-python.png", "image/png"],
  ["coursera-supervised-ml.png", "image/png"],
]);

function getProtectedPayload() {
  return {
    email: process.env.PROTECTED_EMAIL || "dibyasarothidibya@gmail.com",
    whatsapp: process.env.PROTECTED_WHATSAPP || "+880 1704 909232",
    whatsappDigits: process.env.PROTECTED_WHATSAPP_DIGITS || "8801704909232",
    academics: [
      { label: "IELTS Academic · 2025", score: "7.0", detail: "Overall Band Score · IDP / British Council" },
      { label: "HSC Science · 2025", score: "5.00", detail: "GPA 5.00 / 5.00 · Dhaka Board" },
      { label: "SSC Science · 2023", score: "5.00", detail: "Golden GPA 5.00 / 5.00 · Dhaka Board" },
    ],
    resumeUrl: "/api/resume",
    documents: [
      { url: "/api/credentials/cloudcamp-2026-certificate.jpg", caption: "CloudCamp 2026 Certificate" },
      { url: "/api/credentials/cloudcamp-2026-mediguard-card.jpg", caption: "Table Card · 1-M-02-07" },
      { url: "/api/credentials/mediguard-pitch-script.jpg", caption: "3-Minute Live Pitch Script" },
      { url: "/api/credentials/bncc-cadetship-certificate.png", caption: "BNCC Senior Sergeant Certificate" },
      { url: "/api/credentials/udemy-100-days-python.png", caption: "Udemy · 100 Days of Code" },
      { url: "/api/credentials/coursera-supervised-ml.png", caption: "Coursera · Supervised ML" },
    ],
  };
}

exports.api = onRequest({ region: "us-central1", maxInstances: 2 }, async (req, res) => {
  setNoCacheHeaders(res);
  const ip = getClientIp(req);
  const urlPath = (req.path || "").replace(/\/+$/, "") || "/";

  // POST /api/verify — verify Cloudflare Turnstile token and issue signed HttpOnly cookie
  if (urlPath === "/api/verify" && req.method === "POST") {
    const rl = checkRateLimit(`verify:${ip}`, VERIFY_LIMIT);
    if (!rl.allowed) {
      res.setHeader("Retry-After", String(rl.retryAfter));
      return res.status(429).json({ error: "Too many verification attempts. Please try again later." });
    }

    const secretKey = process.env.TURNSTILE_SECRET_KEY;
    const signingSecret = getSecret();
    if (!secretKey || !signingSecret) {
      return res.status(503).json({ error: "Verification service is not configured yet." });
    }

    const token = req.body && typeof req.body.token === "string" ? req.body.token.trim() : "";
    if (!token) {
      return res.status(400).json({ error: "Missing Turnstile verification token." });
    }

    try {
      const form = new URLSearchParams();
      form.append("secret", secretKey);
      form.append("response", token);
      if (ip !== "unknown") form.append("remoteip", ip);

      const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        body: form,
      });
      const data = await verifyRes.json();
      if (!data.success) {
        return res.status(403).json({ error: "Verification failed. Please complete the challenge again." });
      }

      const exp = Math.floor(Date.now() / 1000) + COOKIE_TTL_SEC;
      const sig = signToken(exp, signingSecret);
      res.setHeader(
        "Set-Cookie",
        `${COOKIE_NAME}=${exp}.${sig}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${COOKIE_TTL_SEC}`
      );
      return res.status(200).json({ verified: true, data: getProtectedPayload() });
    } catch {
      return res.status(502).json({ error: "Could not reach verification server. Please retry." });
    }
  }

  // Rate limit all protected read endpoints
  const rl = checkRateLimit(`data:${ip}`, DATA_LIMIT);
  if (!rl.allowed) {
    res.setHeader("Retry-After", String(rl.retryAfter));
    return res.status(429).json({ error: "Too many requests. Please slow down." });
  }

  // GET /api/protected
  if (urlPath === "/api/protected" && req.method === "GET") {
    if (!isCookieValid(req)) {
      return res.status(401).json({ error: "Verification required." });
    }
    return res.status(200).json(getProtectedPayload());
  }

  // GET /api/resume
  if (urlPath === "/api/resume" && req.method === "GET") {
    if (!isCookieValid(req)) {
      return res.status(401).json({ error: "Verification required." });
    }
    const filePath = path.join(__dirname, "private-assets", "Dibya-Sarothi-Simanta-Resume.pdf");
    if (!fs.existsSync(filePath)) return res.status(404).json({ error: "Resume not found." });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", 'inline; filename="Dibya-Sarothi-Simanta-Resume.pdf"');
    return fs.createReadStream(filePath).pipe(res);
  }

  // GET /api/credentials/:filename
  if (urlPath.startsWith("/api/credentials/") && req.method === "GET") {
    if (!isCookieValid(req)) {
      return res.status(401).json({ error: "Verification required." });
    }
    const filename = path.basename(urlPath.slice("/api/credentials/".length));
    const mime = ALLOWED_CREDENTIALS.get(filename);
    if (!mime) return res.status(404).json({ error: "Document not found." });
    const filePath = path.join(__dirname, "private-assets", "credentials", filename);
    if (!fs.existsSync(filePath)) return res.status(404).json({ error: "Document not found." });
    res.setHeader("Content-Type", mime);
    return fs.createReadStream(filePath).pipe(res);
  }

  return res.status(404).json({ error: "Not found." });
});
