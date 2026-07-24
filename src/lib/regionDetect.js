export async function detectRegion() {
  const locale = navigator.language || 'en';
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch('https://ipapi.co/json/', { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) throw new Error('geo failed');
    const data = await res.json();
    return { locale, country: data.country_code || null, city: data.city || null };
  } catch (_) {
    return { locale, country: null, city: null };
  }
}
