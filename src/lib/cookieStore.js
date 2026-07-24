const COOKIE_NAME = 'pf_analytics';
const EXPIRES_DAYS = 365;

function readRaw() {
  try {
    const raw = document.cookie
      .split('; ')
      .find(r => r.startsWith(COOKIE_NAME + '='))
      ?.split('=')
      .slice(1)
      .join('=');
    return raw ? JSON.parse(decodeURIComponent(raw)) : null;
  } catch (_) {
    return null;
  }
}

function writeRaw(payload) {
  try {
    const d = new Date();
    d.setDate(d.getDate() + EXPIRES_DAYS);
    document.cookie = `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(payload))}; expires=${d.toUTCString()}; path=/; SameSite=Lax`;
  } catch (_) {}
}

export function getAnalytics() {
  const data = readRaw();
  if (!data || data.version !== 1) return { version: 1, visits: [] };
  return data;
}

export function appendVisit(record) {
  const payload = getAnalytics();
  payload.visits.push(record);
  writeRaw(payload);
  return payload;
}

export function isReturningVisitor() {
  const data = readRaw();
  return !!(data && data.version === 1 && data.visits && data.visits.length > 0);
}
