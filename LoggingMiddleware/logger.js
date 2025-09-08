
const LOG_KEY = "rus_logs";     

function readLogs() {
  try {
    const raw = localStorage.getItem(LOG_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeLogs(logs) {
  try {
    localStorage.setItem(LOG_KEY, JSON.stringify(logs));
  } catch {}
}

export function logEvent(type, payload = {}) {
  const logs = readLogs();
  logs.push({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
    ts: new Date().toISOString(),
    type,
    payload
  });
  writeLogs(logs);
}

export function getLogs() {
  return readLogs();
}

export function clearLogs() {
  writeLogs([]);
}
