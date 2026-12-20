export const HIJRI_MONTHS = [
  { number: 1, name: 'Muharram' },
  { number: 2, name: 'Safar' },
  { number: 3, name: "Rabi' al-Awwal" },
  { number: 4, name: "Rabi' al-Thani" },
  { number: 5, name: 'Jumada al-Ula' },
  { number: 6, name: 'Jumada al-Thani' },
  { number: 7, name: 'Rajab' },
  { number: 8, name: "Sha'ban" },
  { number: 9, name: 'Ramadan' },
  { number: 10, name: 'Shawwal' },
  { number: 11, name: "Dhu al-Qi'dah" },
  { number: 12, name: 'Dhu al-Hijjah' },
];

export const DEFAULT_COUNTRIES = [
  { code: 'SA', name: 'Saudi Arabia' },
  { code: 'AE', name: 'United Arab Emirates' },
  { code: 'QA', name: 'Qatar' },
  { code: 'KW', name: 'Kuwait' },
  { code: 'BH', name: 'Bahrain' },
  { code: 'OM', name: 'Oman' },
  { code: 'EG', name: 'Egypt' },
  { code: 'JO', name: 'Jordan' },
  { code: 'TR', name: 'Türkiye' },
  { code: 'MY', name: 'Malaysia' },
  { code: 'ID', name: 'Indonesia' },
  { code: 'SG', name: 'Singapore' },
  { code: 'PK', name: 'Pakistan' },
  { code: 'IN', name: 'India' },
  { code: 'BD', name: 'Bangladesh' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'AU', name: 'Australia' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'NL', name: 'Netherlands' },
];

export const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
export const ISO_COUNTRY_RE = /^[A-Z]{2}$/;
export const HIJRI_COLLECTION = 'hijri_months';

export function buildHijriDocId(hijriYear, hijriMonth) {
  return `${hijriYear}-${String(hijriMonth).padStart(2, '0')}`;
}

export function getMonthName(hijriMonth) {
  return HIJRI_MONTHS.find((m) => m.number === Number(hijriMonth))?.name || `Month ${hijriMonth}`;
}
