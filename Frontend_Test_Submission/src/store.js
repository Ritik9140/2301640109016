import { logEvent } from "./logger";

const KEY = "rus_links";

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function write(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function loadLinks() {
  return read();
}

export function findByCode(code) {
  return read().find(l => l.code.toLowerCase() === String(code||'').toLowerCase());
}

export function codeExists(code) {
  return !!findByCode(code);
}

export function saveLink(link) {
  const list = read();
  list.push(link);
  write(list);
  logEvent("link_created", { code: link.code, url: link.longUrl, expiresAt: link.expiresAt });
  return link;
}

export function recordClick(code, click) {
  const list = read();
  const idx = list.findIndex(l => l.code.toLowerCase() === String(code||'').toLowerCase());
  if (idx >= 0) {
    const l = list[idx];
    l.totalClicks = (l.totalClicks || 0) + 1;
    l.clicks = l.clicks || [];
    l.clicks.push(click);
    list[idx] = l;
    write(list);
    logEvent("link_clicked", { code, ts: click.ts, referrer: click.referrer, tz: click.tz });
  }
}

export function generateUniqueCode(len = 6) {
  const alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let attempt = 0;
  while (attempt < 10000) {
    let code = "";
    for (let i = 0; i < len; i++) {
      code += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    if (!codeExists(code)) return code;
    attempt++;
  }
  throw new Error("Unable to generate unique shortcode");
}
