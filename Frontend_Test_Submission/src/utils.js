
export function isValidHttpUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

export function minutesFromNow(mins) {
  const dt = new Date();
  dt.setMinutes(dt.getMinutes() + mins);
  return dt.toISOString();
}

export function toLocal(dtIso) {
  try {
    return new Date(dtIso).toLocaleString();
  } catch {
    return dtIso;
  }
}

export function isExpired(iso) {
  return new Date(iso).getTime() < Date.now();
}

export function validateShortcode(code) {
  if (!code) return { ok: true };
  const re = /^[a-zA-Z0-9]{3,20}$/;
  return { ok: re.test(code), msg: "Shortcode must be 3-20 numeric characters" };
}
