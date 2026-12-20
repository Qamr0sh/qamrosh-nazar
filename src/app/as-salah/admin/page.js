'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  KeyRound,
  LogOut,
  Plus,
  RefreshCw,
  Save,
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
  if (!startIso || !/^\d{4}-\d{2}-\d{2}$/.test(startIso)) {
    return null;
  }
  const now = new Date();
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const [y, m, d] = startIso.split('-').map(Number);
  const startUtc = Date.UTC(y, m - 1, d);
  const diffDays = Math.round((todayUtc - startUtc) / 86400000);
  const endIso = shiftIsoDate(startIso, days);

  if (diffDays >= 0 && diffDays < days) {
    return {
      label: `Today: ${diffDays + 1} ${monthName} ${hijriYear}H`,
      tone: 'active',
      nextMonthStart: endIso,
    };
  }
  if (diffDays < 0) {
    const away = -diffDays;
    return {
      label: `Starts in ${away} ${away === 1 ? 'day' : 'days'}`,
      tone: 'upcoming',
      nextMonthStart: endIso,
    };
  }
  return {
    label: `Ended (${days} days)`,
    tone: 'ended',
    nextMonthStart: endIso,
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
  const [selectedMonth, setSelectedMonth] = useState(9);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
  const [newCountryCode, setNewCountryCode] = useState('');
  const [showAddCountry, setShowAddCountry] = useState(false);
  const [autoCascade, setAutoCascade] = useState(true);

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
            : `Saved ${activeMonth.name} ${activeMonth.hijriYear}H. Apps will update automatically.`,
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
      text: `Set all ${DEFAULT_COUNTRIES.length} countries to ${formatReadableDate(activeMonth.defaultStart)}. Remember to click Save.`,
    });
  }

  function handleAddCountry() {
    const code = newCountryCode.trim().toUpperCase();
    if (!/^[A-Z]{2}$/.test(code)) {
      setStatusMsg({ type: 'error', text: 'Enter a 2-letter country code like NG, TR, or PK.' });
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

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#071418] text-[#F7F1E3] flex items-center justify-center p-6">
        <p className="text-sm text-[#A8B8BC]">Checking session...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#071418] text-[#F7F1E3] flex items-center justify-center p-6">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-2xl border border-[#28434A] bg-[#0E2228] p-8 shadow-2xl space-y-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">As-Salah Admin</h1>
              <p className="text-xs text-[#A8B8BC]">Moon Sighting & Islamic Month Dates</p>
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
                placeholder="Paste your admin login key"
                className="w-full rounded-xl border border-[#28434A] bg-[#071418] pl-10 pr-4 py-3 text-sm text-[#F7F1E3] placeholder:text-[#5B7076] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>

          {loginError && (
            <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
              {loginError}
            </p>
          )}

          <button
            type="submit"
            disabled={loggingIn}
            className="w-full rounded-xl bg-[#D4AF37] hover:bg-[#E6C86E] text-[#071418] font-semibold text-sm py-3 transition-colors disabled:opacity-60 cursor-pointer"
          >
            {loggingIn ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    );
  }

  const countryEntries = Object.entries(activeMonth.countries || {}).sort(([a], [b]) =>
    (countryNames[a] || a).localeCompare(countryNames[b] || b)
  );

  return (
    <div className="min-h-screen bg-[#071418] text-[#F7F1E3] p-4 sm:p-8 pb-24">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Top Bar */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#28434A] pb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Islamic Calendar Editor</h1>
              <p className="text-xs text-[#A8B8BC]">
                Pick a month, shift any country by -1 or +1 day, and press Save.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              aria-label="Hijri Year"
              value={hijriYear}
              onChange={(e) => setHijriYear(Number(e.target.value))}
              className="rounded-lg border border-[#28434A] bg-[#0E2228] px-3 py-2 text-sm text-[#F7F1E3]"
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
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#28434A] bg-[#0E2228] hover:border-[#D4AF37]/60 px-3 py-2 text-xs cursor-pointer"
              title="Reload from database"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-300 px-3 py-2 text-xs cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </header>

        {/* Status Banner */}
        {statusMsg.text && (
          <div
            className={`rounded-xl border px-4 py-3 text-sm flex items-center gap-2 ${
              statusMsg.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-red-500/10 border-red-500/30 text-red-300'
            }`}
          >
            {statusMsg.type === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
            <span>{statusMsg.text}</span>
          </div>
        )}

        {/* Step 1: Choose Month */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#A8B8BC]">
              Step 1 — Choose Month
            </h2>
            <span className="text-[11px] text-[#A8B8BC] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" /> Saved
            </span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {HIJRI_MONTHS.map((m) => {
              const info = months.find((x) => Number(x.hijriMonth) === m.number);
              const active = selectedMonth === m.number;
              return (
                <button
                  key={m.number}
                  type="button"
                  onClick={() => {
                    setSelectedMonth(m.number);
                    setStatusMsg({ type: '', text: '' });
                  }}
                  className={`shrink-0 rounded-xl px-3.5 py-2.5 text-left border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D4AF37] text-[#071418] border-[#D4AF37] font-bold'
                      : 'bg-[#0E2228] text-[#F7F1E3] border-[#28434A] hover:border-[#D4AF37]/50'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs">
                    <span>
                      {m.number}. {m.name}
                    </span>
                    {info?.saved && (
                      <span
                        className={`w-2 h-2 rounded-full ${active ? 'bg-[#071418]' : 'bg-emerald-400'}`}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 2: Set Main Date */}
        <section className="rounded-2xl border border-[#28434A] bg-[#0E2228] p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h2 className="text-base font-bold">
                Step 2 — Main Date for {activeMonth.name} {activeMonth.hijriYear}H
              </h2>
              <p className="text-xs text-[#A8B8BC]">
                {activeMonth.saved
                  ? 'Saved in database.'
                  : 'Not saved yet — click Save Changes below when ready.'}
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
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] hover:bg-[#E6C86E] text-[#071418] font-bold text-sm px-5 py-2.5 disabled:opacity-60 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                {saving ? 'Saving...' : `Save ${activeMonth.name}`}
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-xs text-[#A8B8BC] mb-1.5">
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
                      className="rounded-xl border border-[#28434A] bg-[#071418] px-2 py-2.5 text-sm text-[#F7F1E3]"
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
                      className="rounded-xl border border-[#28434A] bg-[#071418] px-2 py-2.5 text-sm text-[#F7F1E3]"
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
                      className="rounded-xl border border-[#28434A] bg-[#071418] px-2 py-2.5 text-sm text-[#F7F1E3]"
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
                Selected: <strong>{formatReadableDate(activeMonth.defaultStart)}</strong>
              </p>
            </div>

            <div>
              <span className="block text-xs text-[#A8B8BC] mb-1.5">Month Length</span>
              <div className="grid grid-cols-2 gap-2">
                {[29, 30].map((d) => {
                  const selected = Number(activeMonth.defaultDays) === d;
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => updateActiveMonth((m) => ({ ...m, defaultDays: d }))}
                      className={`rounded-xl py-2.5 text-sm font-semibold border cursor-pointer ${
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
            </div>

            <button
              type="button"
              onClick={handleApplyToAllCountries}
              className="rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-semibold py-3 px-4 cursor-pointer"
            >
              Apply This Date to All Countries
            </button>
          </div>
        </section>

        {/* Step 3: Per-Country Quick Shift */}
        <section className="rounded-2xl border border-[#28434A] bg-[#0E2228] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold">Step 3 — Adjust Countries</h2>
              <p className="text-xs text-[#A8B8BC]">
                Use <strong className="text-[#F7F1E3]">-1 day</strong> or{' '}
                <strong className="text-[#F7F1E3]">+1 day</strong> for moon sighting differences.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddCountry((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#28434A] bg-[#142E36] hover:border-[#D4AF37]/60 px-3 py-2 text-xs font-medium cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Country
            </button>
          </div>

          {showAddCountry && (
            <div className="flex items-center gap-2 bg-[#071418] border border-[#28434A] rounded-xl p-3">
              <input
                type="text"
                maxLength={2}
                value={newCountryCode}
                onChange={(e) => setNewCountryCode(e.target.value.toUpperCase())}
                placeholder="Code (e.g. NG)"
                className="w-32 rounded-lg border border-[#28434A] bg-[#0E2228] px-3 py-2 text-xs uppercase text-[#F7F1E3]"
              />
              <button
                type="button"
                onClick={handleAddCountry}
                className="rounded-lg bg-[#D4AF37] text-[#071418] font-semibold text-xs px-4 py-2 cursor-pointer"
              >
                Add
              </button>
            </div>
          )}

          {countryEntries.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#28434A] p-8 text-center text-sm text-[#A8B8BC]">
              No countries yet. Pick a date in Step 2 and click{' '}
              <strong className="text-[#D4AF37]">Apply This Date to All Countries</strong>.
            </div>
          ) : (
            <div className="grid gap-2.5">
              {countryEntries.map(([code, entry]) => {
                const confirmed = Boolean(entry.confirmed);
                const days = Number(entry.days) === 30 ? 30 : 29;
                const hijriStatus = getCountryHijriStatus(
                  entry.start,
                  days,
                  activeMonth.name,
                  activeMonth.hijriYear
                );
                return (
                  <div
                    key={code}
                    className="flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-xl border border-[#28434A] bg-[#071418]/70 px-4 py-3"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold px-1.5 py-0.5 rounded bg-[#D4AF37]/15 text-[#D4AF37]">
                          {code}
                        </span>
                        <span className="text-sm font-semibold truncate">
                          {countryNames[code] || code}
                        </span>
                        {hijriStatus && (
                          <span
                            className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${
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
                      <p className="text-xs text-[#A8B8BC] mt-1">
                        1st: <span className="text-[#F7F1E3]">{formatReadableDate(entry.start)}</span>
                        {hijriStatus && (
                          <>
                            {' · '}Next month:{' '}
                            <span className="text-[#F7F1E3]">
                              {formatReadableDate(hijriStatus.nextMonthStart)}
                            </span>
                          </>
                        )}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateCountry(code, 'start', shiftIsoDate(entry.start, -1))
                        }
                        className="rounded-lg border border-[#28434A] bg-[#0E2228] hover:border-[#D4AF37] px-2.5 py-1.5 text-xs font-semibold cursor-pointer"
                      >
                        -1 day
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateCountry(code, 'start', shiftIsoDate(entry.start, 1))
                        }
                        className="rounded-lg border border-[#28434A] bg-[#0E2228] hover:border-[#D4AF37] px-2.5 py-1.5 text-xs font-semibold cursor-pointer"
                      >
                        +1 day
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateCountry(code, 'days', days === 29 ? 30 : 29)
                        }
                        className="rounded-lg border border-[#28434A] bg-[#0E2228] hover:border-[#D4AF37] px-2.5 py-1.5 text-xs cursor-pointer"
                        title="Toggle 29 / 30 days"
                      >
                        {days} days
                      </button>

                      <button
                        type="button"
                        onClick={() => handleUpdateCountry(code, 'confirmed', !confirmed)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                          confirmed
                            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                            : 'bg-[#0E2228] border-[#28434A] text-[#A8B8BC]'
                        }`}
                      >
                        {confirmed ? 'Confirmed' : 'Expected'}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleRemoveCountry(code)}
                        className="text-red-400/70 hover:text-red-300 p-1.5 cursor-pointer"
                        title={`Remove ${code}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
