'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCheck,
  CheckCircle2,
  KeyRound,
  LogOut,
  Moon,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { DEFAULT_COUNTRIES, HIJRI_MONTHS } from '@/lib/hijriConstants';

const API_BASE = '/api/as-salah/admin';
const GREGORIAN_MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

function parseIsoParts(iso) {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    const now = new Date();
    return { y: now.getUTCFullYear(), m: now.getUTCMonth() + 1, d: now.getUTCDate() };
  }
  const [y, m, d] = iso.split('-').map(Number);
  return { y, m, d };
}

function buildIsoDate(y, m, d) {
  const maxDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const safeDay = Math.min(Math.max(1, d), maxDay);
  return `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(safeDay).padStart(2, '0')}`;
}

function shiftIsoDate(iso, deltaDays) {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return dt.toISOString().slice(0, 10);
}

function formatReadableDate(iso) {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return 'Not set';
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString('en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function getCountryHijriStatus(startIso, days, monthName, hijriYear) {
  if (!startIso || !/^\d{4}-\d{2}-\d{2}$/.test(startIso)) return null;
  const now = new Date();
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const [y, m, d] = startIso.split('-').map(Number);
  const startUtc = Date.UTC(y, m - 1, d);
  const diffDays = Math.round((todayUtc - startUtc) / 86400000);
  const nextMonthStart = shiftIsoDate(startIso, days);

  if (diffDays >= 0 && diffDays < days) {
    return {
      label: `Today: ${diffDays + 1} ${monthName}`,
      tone: 'active',
      nextMonthStart,
    };
  }
  if (diffDays < 0) {
    const away = -diffDays;
    return {
      label: `In ${away} ${away === 1 ? 'day' : 'days'}`,
      tone: 'upcoming',
      nextMonthStart,
    };
  }
  return {
    label: `Ended`,
    tone: 'ended',
    nextMonthStart,
  };
}

function buildCountryNameMap() {
  return Object.fromEntries(DEFAULT_COUNTRIES.map((c) => [c.code, c.name]));
}

export default function AsSalahAdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [accessKey, setAccessKey] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [hijriYear, setHijriYear] = useState(1448);
  const [months, setMonths] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(7);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [dirtyMonths, setDirtyMonths] = useState({});
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
  const [autoCascade, setAutoCascade] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('all'); // 'all' | 'confirmed' | 'expected' | 'diff'
  const [newCountryCode, setNewCountryCode] = useState('');
  const [showAddCountry, setShowAddCountry] = useState(false);

  const countryNames = useMemo(() => buildCountryNameMap(), []);

  const checkSession = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/login/`, { cache: 'no-store' });
      const data = await res.json();
      setAuthenticated(Boolean(data?.authenticated));
    } catch {
      setAuthenticated(false);
    } finally {
      setAuthChecked(true);
    }
  }, []);

  const loadMonths = useCallback(async (year) => {
    setLoading(true);
    setStatusMsg({ type: '', text: '' });
    try {
      const res = await fetch(`${API_BASE}/hijri/?year=${year}`, { cache: 'no-store' });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: 'error', text: data?.error || 'Failed to load Hijri months.' });
        return;
      }
      setMonths(Array.isArray(data?.months) ? data.months : []);
      setDirtyMonths({});
    } catch {
      setStatusMsg({ type: 'error', text: 'Network error while loading months.' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  useEffect(() => {
    if (authenticated) {
      loadMonths(hijriYear);
    }
  }, [authenticated, hijriYear, loadMonths]);

  const activeMonth = useMemo(() => {
    return (
      months.find((m) => Number(m.hijriMonth) === Number(selectedMonth)) || {
        hijriYear,
        hijriMonth: selectedMonth,
        name: HIJRI_MONTHS.find((m) => m.number === selectedMonth)?.name || `Month ${selectedMonth}`,
        defaultStart: '',
        defaultDays: 29,
        countries: {},
        saved: false,
      }
    );
  }, [months, selectedMonth, hijriYear]);

  function updateActiveMonth(updater) {
    setMonths((prev) =>
      prev.map((m) => (Number(m.hijriMonth) === Number(selectedMonth) ? updater(m) : m))
    );
    setDirtyMonths((prev) => ({ ...prev, [selectedMonth]: true }));
  }

  async function handleLogin(e) {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await fetch(`${API_BASE}/login/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: accessKey }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data?.error || 'Invalid access key.');
        return;
      }
      setAccessKey('');
      setAuthenticated(true);
    } catch {
      setLoginError('Unable to reach login endpoint.');
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch(`${API_BASE}/logout/`, { method: 'POST' });
    setAuthenticated(false);
    setMonths([]);
    setDirtyMonths({});
  }

  async function handleSaveMonth() {
    setSaving(true);
    setStatusMsg({ type: '', text: '' });
    try {
      const res = await fetch(`${API_BASE}/hijri/`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          hijriYear: activeMonth.hijriYear,
          hijriMonth: activeMonth.hijriMonth,
          defaultStart: activeMonth.defaultStart,
          defaultDays: Number(activeMonth.defaultDays),
          countries: activeMonth.countries || {},
          autoCascade,
        }),
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: 'error', text: data?.error || 'Failed to save month.' });
        return;
      }
      const cascadedCount = Array.isArray(data?.cascadedMonths) ? data.cascadedMonths.length : 0;
      await loadMonths(activeMonth.hijriYear);
      setStatusMsg({
        type: 'success',
        text:
          cascadedCount > 0
            ? `Saved ${activeMonth.name} ${activeMonth.hijriYear}H and auto-adjusted ${cascadedCount} upcoming ${cascadedCount === 1 ? 'month' : 'months'}.`
            : `Saved ${activeMonth.name} ${activeMonth.hijriYear}H. Apps sync automatically.`,
      });
    } catch {
      setStatusMsg({ type: 'error', text: 'Network error while saving.' });
    } finally {
      setSaving(false);
    }
  }

  function handleApplyToAllCountries() {
    if (!activeMonth.defaultStart) {
      setStatusMsg({ type: 'error', text: 'Pick the 1st day date first.' });
      return;
    }
    updateActiveMonth((m) => {
      const next = { ...(m.countries || {}) };
      for (const c of DEFAULT_COUNTRIES) {
        next[c.code] = {
          start: m.defaultStart,
          days: Number(m.defaultDays) || 29,
          confirmed: next[c.code]?.confirmed ?? false,
        };
      }
      return { ...m, countries: next };
    });
    setStatusMsg({
      type: 'success',
      text: `Updated all ${DEFAULT_COUNTRIES.length} countries to ${formatReadableDate(activeMonth.defaultStart)}. Press Save to publish.`,
    });
  }

  function handleConfirmAll() {
    updateActiveMonth((m) => {
      const next = {};
      for (const [code, entry] of Object.entries(m.countries || {})) {
        next[code] = { ...entry, confirmed: true };
      }
      return { ...m, countries: next };
    });
  }

  function handleAddCountry() {
    const code = newCountryCode.trim().toUpperCase();
    if (!/^[A-Z]{2}$/.test(code)) {
      setStatusMsg({ type: 'error', text: 'Enter a valid 2-letter ISO code (e.g. MA, NG, ZA).' });
      return;
    }
    updateActiveMonth((m) => ({
      ...m,
      countries: {
        ...(m.countries || {}),
        [code]: m.countries?.[code] || {
          start: m.defaultStart || '',
          days: Number(m.defaultDays) || 29,
          confirmed: false,
        },
      },
    }));
    setNewCountryCode('');
    setShowAddCountry(false);
    setStatusMsg({ type: '', text: '' });
  }

  function handleUpdateCountry(code, field, value) {
    updateActiveMonth((m) => ({
      ...m,
      countries: {
        ...(m.countries || {}),
        [code]: {
          ...m.countries[code],
          [field]: value,
        },
      },
    }));
  }

  function handleRemoveCountry(code) {
    updateActiveMonth((m) => {
      const next = { ...(m.countries || {}) };
      delete next[code];
      return { ...m, countries: next };
    });
  }

  const allCountryEntries = useMemo(() => {
    return Object.entries(activeMonth.countries || {}).sort(([a], [b]) =>
      (countryNames[a] || a).localeCompare(countryNames[b] || b)
    );
  }, [activeMonth.countries, countryNames]);

  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allCountryEntries.filter(([code, entry]) => {
      const name = (countryNames[code] || code).toLowerCase();
      if (q && !name.includes(q) && !code.toLowerCase().includes(q)) return false;
      if (countryFilter === 'confirmed') return Boolean(entry.confirmed);
      if (countryFilter === 'expected') return !entry.confirmed;
      if (countryFilter === 'diff') {
        return (
          entry.start !== activeMonth.defaultStart ||
          Number(entry.days) !== Number(activeMonth.defaultDays)
        );
      }
      return true;
    });
  }, [allCountryEntries, countryNames, searchQuery, countryFilter, activeMonth.defaultStart, activeMonth.defaultDays]);

  const savedMonthsCount = useMemo(
    () => months.filter((m) => m.saved).length,
    [months]
  );

  const confirmedCount = useMemo(
    () => allCountryEntries.filter(([, e]) => Boolean(e.confirmed)).length,
    [allCountryEntries]
  );

  const diffCount = useMemo(
    () =>
      allCountryEntries.filter(
        ([, e]) =>
          e.start !== activeMonth.defaultStart ||
          Number(e.days) !== Number(activeMonth.defaultDays)
      ).length,
    [allCountryEntries, activeMonth.defaultStart, activeMonth.defaultDays]
  );

  const isDirty = Boolean(dirtyMonths[selectedMonth]);
  const nextMonthStart = activeMonth.defaultStart
    ? shiftIsoDate(activeMonth.defaultStart, Number(activeMonth.defaultDays) || 29)
    : '';

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#071418] text-[#F7F1E3] flex items-center justify-center p-6">
        <div className="flex items-center gap-3 text-sm text-[#A8B8BC]">
          <Moon className="w-4 h-4 text-[#D4AF37] animate-pulse" />
          Loading As-Salah Admin...
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#071418] text-[#F7F1E3] flex items-center justify-center p-6 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 25%, rgba(212,175,55,0.12), transparent 55%)',
          }}
        />
        <form
          onSubmit={handleLogin}
          className="relative w-full max-w-md rounded-3xl border border-[#28434A] bg-[#0E2228]/95 backdrop-blur-xl p-8 shadow-2xl space-y-6"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">As-Salah Control</h1>
              <p className="text-xs text-[#A8B8BC]">Islamic Calendar & Moon Sighting Panel</p>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="admin-key" className="block text-xs font-medium text-[#A8B8BC]">
              Admin Access Key
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-[#A8B8BC] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-key"
                type="password"
                required
                value={accessKey}
                onChange={(e) => setAccessKey(e.target.value)}
                placeholder="Paste your admin key"
                className="w-full rounded-xl border border-[#28434A] bg-[#071418] pl-10 pr-4 py-3 text-sm text-[#F7F1E3] placeholder:text-[#5B7076] focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
            </div>
          </div>

          {loginError && (
            <p className="text-xs text-red-300 bg-red-500/10 border border-red-500/30 rounded-xl px-3.5 py-2.5">
              {loginError}
            </p>
          )}

          <button
            type="submit"
            disabled={loggingIn}
            className="w-full rounded-xl bg-[#D4AF37] hover:bg-[#E6C86E] text-[#071418] font-bold text-sm py-3 transition-colors disabled:opacity-60 cursor-pointer"
          >
            {loggingIn ? 'Verifying...' : 'Sign In'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#071418] text-[#F7F1E3] pb-20">
      {/* Subtle Ambient Glow */}
      <div
        className="fixed inset-x-0 top-0 h-72 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 100% at 50% 0%, rgba(212,175,55,0.10), transparent 70%)',
        }}
      />

      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 border-b border-[#28434A]/80 bg-[#071418]/85 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
              <Moon className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight">As-Salah Hijri Calendar</h1>
              <p className="text-[11px] text-[#A8B8BC]">
                Silent live sync to all As-Salah apps
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              aria-label="Hijri Year"
              value={hijriYear}
              onChange={(e) => setHijriYear(Number(e.target.value))}
              className="rounded-xl border border-[#28434A] bg-[#0E2228] px-3 py-2 text-sm font-semibold text-[#F7F1E3] focus:outline-none focus:border-[#D4AF37]"
            >
              {[1447, 1448, 1449, 1450, 1451].map((yr) => (
                <option key={yr} value={yr}>
                  {yr}H
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => loadMonths(hijriYear)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#28434A] bg-[#0E2228] hover:border-[#D4AF37]/60 px-3 py-2 text-xs font-medium cursor-pointer transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/25 bg-red-500/10 hover:bg-red-500/20 text-red-300 px-3 py-2 text-xs font-medium cursor-pointer transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative max-w-6xl mx-auto px-4 sm:px-8 pt-6 space-y-6">
        {/* Status Banner */}
        {statusMsg.text && (
          <div
            className={`rounded-2xl border px-4 py-3 text-sm flex items-center gap-2.5 ${
              statusMsg.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                : 'bg-red-500/10 border-red-500/30 text-red-200'
            }`}
          >
            {statusMsg.type === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
            <span>{statusMsg.text}</span>
          </div>
        )}

        {/* Quick Overview Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-2xl border border-[#28434A] bg-[#0E2228]/90 px-4 py-3.5">
            <p className="text-[11px] uppercase tracking-wider text-[#A8B8BC]">Months Saved ({hijriYear}H)</p>
            <p className="text-2xl font-bold mt-1 text-[#F7F1E3]">
              {savedMonthsCount}
              <span className="text-sm font-normal text-[#A8B8BC]"> / 12</span>
            </p>
          </div>
          <div className="rounded-2xl border border-[#28434A] bg-[#0E2228]/90 px-4 py-3.5">
            <p className="text-[11px] uppercase tracking-wider text-[#A8B8BC]">
              Confirmed ({activeMonth.name})
            </p>
            <p className="text-2xl font-bold mt-1 text-emerald-300">
              {confirmedCount}
              <span className="text-sm font-normal text-[#A8B8BC]">
                {' '}
                / {allCountryEntries.length}
              </span>
            </p>
          </div>
          <div className="rounded-2xl border border-[#28434A] bg-[#0E2228]/90 px-4 py-3.5">
            <p className="text-[11px] uppercase tracking-wider text-[#A8B8BC]">Next Month Begins</p>
            <p className="text-lg font-bold mt-1.5 text-[#E6C86E]">
              {nextMonthStart ? formatReadableDate(nextMonthStart) : 'Not set'}
            </p>
          </div>
        </section>

        {/* Month Grid Selector */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#A8B8BC]">
              1. Select Hijri Month
            </h2>
            <span className="text-[11px] text-[#A8B8BC] flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" /> Saved
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400" /> Unsaved
              </span>
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
            {HIJRI_MONTHS.map((m) => {
              const info = months.find((x) => Number(x.hijriMonth) === m.number);
              const active = selectedMonth === m.number;
              const dirty = Boolean(dirtyMonths[m.number]);
              return (
                <button
                  key={m.number}
                  type="button"
                  onClick={() => {
                    setSelectedMonth(m.number);
                    setStatusMsg({ type: '', text: '' });
                  }}
                  className={`rounded-xl px-3 py-2.5 text-left border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#D4AF37] text-[#071418] border-[#D4AF37] shadow-lg shadow-[#D4AF37]/15'
                      : 'bg-[#0E2228] text-[#F7F1E3] border-[#28434A] hover:border-[#D4AF37]/50'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-semibold opacity-75">
                    <span>Month {m.number}</span>
                    {dirty ? (
                      <span className="w-2 h-2 rounded-full bg-amber-400" title="Unsaved changes" />
                    ) : info?.saved ? (
                      <span
                        className={`w-2 h-2 rounded-full ${active ? 'bg-[#071418]' : 'bg-emerald-400'}`}
                        title="Saved in MongoDB"
                      />
                    ) : null}
                  </div>
                  <div className={`text-xs sm:text-sm truncate mt-0.5 ${active ? 'font-bold' : 'font-medium'}`}>
                    {m.name}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Main Date Card */}
        <section className="rounded-3xl border border-[#28434A] bg-[#0E2228] p-5 sm:p-6 space-y-5 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-[#28434A]/80 pb-4">
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-lg font-bold">
                  2. {activeMonth.name} {activeMonth.hijriYear}H
                </h2>
                {isDirty ? (
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300">
                    Unsaved changes
                  </span>
                ) : activeMonth.saved ? (
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300">
                    Live
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/5 border border-white/15 text-[#A8B8BC]">
                    Draft
                  </span>
                )}
              </div>
              <p className="text-xs text-[#A8B8BC] mt-1">
                Set the primary 1st day date and length. Countries not listed fall back to this date.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 text-xs text-[#A8B8BC] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={autoCascade}
                  onChange={(e) => setAutoCascade(e.target.checked)}
                  className="w-4 h-4 accent-[#D4AF37] cursor-pointer"
                />
                Auto-update upcoming months
              </label>
              <button
                type="button"
                disabled={saving || loading}
                onClick={handleSaveMonth}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] hover:bg-[#E6C86E] text-[#071418] font-bold text-sm px-5 py-2.5 disabled:opacity-60 cursor-pointer shadow-md shadow-[#D4AF37]/20 transition-colors"
              >
                <Save className="w-4 h-4" />
                {saving ? 'Saving...' : `Save ${activeMonth.name}`}
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-xs font-medium text-[#A8B8BC] mb-1.5">
                1st Day of {activeMonth.name}
              </label>
              {(() => {
                const { y, m, d } = parseIsoParts(activeMonth.defaultStart);
                return (
                  <div className="grid grid-cols-3 gap-1.5">
                    <select
                      aria-label="Day"
                      value={activeMonth.defaultStart ? d : 1}
                      onChange={(e) =>
                        updateActiveMonth((prev) => ({
                          ...prev,
                          defaultStart: buildIsoDate(y, m, Number(e.target.value)),
                        }))
                      }
                      className="rounded-xl border border-[#28434A] bg-[#071418] px-2 py-2.5 text-sm font-medium text-[#F7F1E3] focus:outline-none focus:border-[#D4AF37]"
                    >
                      {Array.from({ length: 31 }, (_, i) => i + 1).map((dayNum) => (
                        <option key={dayNum} value={dayNum}>
                          {dayNum}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="Month"
                      value={activeMonth.defaultStart ? m : 1}
                      onChange={(e) =>
                        updateActiveMonth((prev) => ({
                          ...prev,
                          defaultStart: buildIsoDate(y, Number(e.target.value), d),
                        }))
                      }
                      className="rounded-xl border border-[#28434A] bg-[#071418] px-2 py-2.5 text-sm font-medium text-[#F7F1E3] focus:outline-none focus:border-[#D4AF37]"
                    >
                      {GREGORIAN_MONTHS.map((label, idx) => (
                        <option key={label} value={idx + 1}>
                          {label}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="Year"
                      value={activeMonth.defaultStart ? y : 2026}
                      onChange={(e) =>
                        updateActiveMonth((prev) => ({
                          ...prev,
                          defaultStart: buildIsoDate(Number(e.target.value), m, d),
                        }))
                      }
                      className="rounded-xl border border-[#28434A] bg-[#071418] px-2 py-2.5 text-sm font-medium text-[#F7F1E3] focus:outline-none focus:border-[#D4AF37]"
                    >
                      {[2025, 2026, 2027, 2028, 2029, 2030].map((yr) => (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              })()}
              <p className="text-[11px] text-[#E6C86E] mt-1.5">
                <strong>{formatReadableDate(activeMonth.defaultStart)}</strong>
              </p>
            </div>

            <div>
              <span className="block text-xs font-medium text-[#A8B8BC] mb-1.5">Month Length</span>
              <div className="grid grid-cols-2 gap-2">
                {[29, 30].map((d) => {
                  const selected = Number(activeMonth.defaultDays) === d;
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => updateActiveMonth((m) => ({ ...m, defaultDays: d }))}
                      className={`rounded-xl py-2.5 text-sm font-semibold border cursor-pointer transition-colors ${
                        selected
                          ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]'
                          : 'bg-[#071418] border-[#28434A] text-[#A8B8BC] hover:border-[#D4AF37]/40'
                      }`}
                    >
                      {d} days
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-[#A8B8BC] mt-1.5">Standard lunar cycle</p>
            </div>

            <div className="space-y-1.5">
              <button
                type="button"
                onClick={handleApplyToAllCountries}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-semibold py-2.5 px-4 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Apply Date to All Countries
              </button>
              <p className="text-[11px] text-[#A8B8BC] text-center">
                Overwrites dates below with main date
              </p>
            </div>
          </div>
        </section>

        {/* Country Adjustments Card */}
        <section className="rounded-3xl border border-[#28434A] bg-[#0E2228] p-5 sm:p-6 space-y-4 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold">3. Per-Country Dates</h2>
              <p className="text-xs text-[#A8B8BC]">
                Shift any country by <strong className="text-[#F7F1E3]">-1</strong> /{' '}
                <strong className="text-[#F7F1E3]">+1 day</strong> for local moon sighting.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleConfirmAll}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 px-3 py-2 text-xs font-semibold cursor-pointer transition-colors"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                Confirm All
              </button>
              <button
                type="button"
                onClick={() => setShowAddCountry((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#28434A] bg-[#142E36] hover:border-[#D4AF37]/60 px-3 py-2 text-xs font-semibold cursor-pointer transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Country
              </button>
            </div>
          </div>

          {/* Search & Filter Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-[#A8B8BC] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search country or code..."
                className="w-full rounded-xl border border-[#28434A] bg-[#071418] pl-9 pr-3 py-2 text-xs text-[#F7F1E3] placeholder:text-[#5B7076] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: `All (${allCountryEntries.length})` },
                { id: 'confirmed', label: `Confirmed (${confirmedCount})` },
                { id: 'expected', label: `Expected (${allCountryEntries.length - confirmedCount})` },
                { id: 'diff', label: `Adjusted (${diffCount})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCountryFilter(tab.id)}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-semibold border cursor-pointer transition-colors ${
                    countryFilter === tab.id
                      ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]'
                      : 'bg-[#071418] border-[#28434A] text-[#A8B8BC] hover:border-[#D4AF37]/40'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {showAddCountry && (
            <div className="flex flex-wrap items-center gap-2 bg-[#071418] border border-[#28434A] rounded-2xl p-3">
              <input
                type="text"
                maxLength={2}
                value={newCountryCode}
                onChange={(e) => setNewCountryCode(e.target.value.toUpperCase())}
                placeholder="ISO code (e.g. MA)"
                className="w-40 rounded-lg border border-[#28434A] bg-[#0E2228] px-3 py-2 text-xs uppercase text-[#F7F1E3]"
              />
              <button
                type="button"
                onClick={handleAddCountry}
                className="rounded-lg bg-[#D4AF37] text-[#071418] font-bold text-xs px-4 py-2 cursor-pointer"
              >
                Add Country
              </button>
            </div>
          )}

          {filteredCountries.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#28434A] p-8 text-center text-sm text-[#A8B8BC]">
              {allCountryEntries.length === 0 ? (
                <>
                  No countries yet. Pick a date above and press{' '}
                  <strong className="text-[#D4AF37]">Apply Date to All Countries</strong>.
                </>
              ) : (
                'No countries match your search or filter.'
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
              {filteredCountries.map(([code, entry]) => {
                const confirmed = Boolean(entry.confirmed);
                const days = Number(entry.days) === 30 ? 30 : 29;
                const differs =
                  entry.start !== activeMonth.defaultStart ||
                  days !== Number(activeMonth.defaultDays);
                const hijriStatus = getCountryHijriStatus(
                  entry.start,
                  days,
                  activeMonth.name,
                  activeMonth.hijriYear
                );

                return (
                  <div
                    key={code}
                    className={`rounded-2xl border p-3.5 transition-colors space-y-3 ${
                      differs
                        ? 'border-[#D4AF37]/45 bg-[#142E36]/60'
                        : 'border-[#28434A] bg-[#071418]/75'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded-md bg-[#D4AF37]/15 text-[#D4AF37]">
                            {code}
                          </span>
                          <span className="text-sm font-semibold truncate">
                            {countryNames[code] || code}
                          </span>
                          {hijriStatus && (
                            <span
                              className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                                hijriStatus.tone === 'active'
                                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                                  : hijriStatus.tone === 'upcoming'
                                    ? 'bg-[#D4AF37]/10 border-[#D4AF37]/30 text-[#E6C86E]'
                                    : 'bg-white/5 border-white/10 text-[#A8B8BC]'
                              }`}
                            >
                              {hijriStatus.label}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#A8B8BC] mt-1">
                          Starts <span className="text-[#F7F1E3] font-medium">{formatReadableDate(entry.start)}</span>
                          {hijriStatus && (
                            <>
                              {' · '}Next: <span className="text-[#F7F1E3]">{formatReadableDate(hijriStatus.nextMonthStart)}</span>
                            </>
                          )}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveCountry(code)}
                        className="text-red-400/60 hover:text-red-300 p-1 rounded-lg hover:bg-red-500/10 cursor-pointer transition-colors"
                        title={`Remove ${code}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateCountry(code, 'start', shiftIsoDate(entry.start, -1))
                        }
                        className="rounded-lg border border-[#28434A] bg-[#0E2228] hover:border-[#D4AF37] px-2.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors"
                      >
                        -1 day
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateCountry(code, 'start', shiftIsoDate(entry.start, 1))
                        }
                        className="rounded-lg border border-[#28434A] bg-[#0E2228] hover:border-[#D4AF37] px-2.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors"
                      >
                        +1 day
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateCountry(code, 'days', days === 29 ? 30 : 29)
                        }
                        className="rounded-lg border border-[#28434A] bg-[#0E2228] hover:border-[#D4AF37] px-2.5 py-1.5 text-xs font-medium cursor-pointer transition-colors"
                      >
                        {days} days
                      </button>
                      <button
                        type="button"
                        onClick={() => handleUpdateCountry(code, 'confirmed', !confirmed)}
                        className={`ml-auto inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                          confirmed
                            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                            : 'bg-[#0E2228] border-[#28434A] text-[#A8B8BC] hover:border-[#D4AF37]/40'
                        }`}
                      >
                        {confirmed && <Check className="w-3 h-3" />}
                        {confirmed ? 'Confirmed' : 'Expected'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
