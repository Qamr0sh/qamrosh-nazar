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
  const [selectedMonth, setSelectedMonth] = useState(9); // Default to Ramadan
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
  const [newCountryCode, setNewCountryCode] = useState('');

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
      updateActiveMonth((m) => ({ ...m, saved: true, updatedAt: data.updatedAt }));
      setStatusMsg({
        type: 'success',
        text: `Saved ${activeMonth.name} ${activeMonth.hijriYear}H to MongoDB.`,
      });
    } catch {
      setStatusMsg({ type: 'error', text: 'Network error while saving.' });
    } finally {
      setSaving(false);
    }
  }

  function handleFillDefaultCountries() {
    if (!activeMonth.defaultStart) {
      setStatusMsg({ type: 'error', text: 'Set a default start date first.' });
      return;
    }
    updateActiveMonth((m) => {
      const next = { ...(m.countries || {}) };
      for (const c of DEFAULT_COUNTRIES) {
        if (!next[c.code]) {
          next[c.code] = {
            start: m.defaultStart,
            days: Number(m.defaultDays) || 29,
            confirmed: false,
          };
        }
      }
      return { ...m, countries: next };
    });
  }

  function handleAddCountry() {
    const code = newCountryCode.trim().toUpperCase();
    if (!/^[A-Z]{2}$/.test(code)) {
      setStatusMsg({ type: 'error', text: 'Enter a valid 2-letter ISO country code (e.g. PK, SA, TR).' });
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
              <p className="text-xs text-[#A8B8BC]">Hijri Month & Country Calendar Control</p>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="admin-key" className="block text-xs font-medium text-[#A8B8BC]">
              Admin Access Key (verified via SHA-256)
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-[#A8B8BC] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-key"
                type="password"
                required
                value={accessKey}
                onChange={(e) => setAccessKey(e.target.value)}
                placeholder="Enter your secret admin key"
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
            {loggingIn ? 'Verifying...' : 'Sign In'}
          </button>
        </form>
      </div>
    );
  }

  const countryEntries = Object.entries(activeMonth.countries || {}).sort(([a], [b]) =>
    a.localeCompare(b)
  );

  return (
    <div className="min-h-screen bg-[#071418] text-[#F7F1E3] p-4 sm:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#28434A] pb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold">As-Salah Hijri Calendar Admin</h1>
              <p className="text-xs text-[#A8B8BC]">
                Edit all 12 Hijri months per country. Changes save directly to MongoDB.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <label className="text-xs text-[#A8B8BC] flex items-center gap-2">
              Year
              <select
                value={hijriYear}
                onChange={(e) => setHijriYear(Number(e.target.value))}
                className="rounded-lg border border-[#28434A] bg-[#0E2228] px-3 py-1.5 text-sm text-[#F7F1E3]"
              >
                {[1447, 1448, 1449, 1450, 1451].map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}H
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={() => loadMonths(hijriYear)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#28434A] bg-[#0E2228] hover:border-[#D4AF37]/60 px-3 py-1.5 text-xs cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Reload
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-300 px-3 py-1.5 text-xs cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </header>

        {/* 12 Month Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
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
                className={`rounded-xl px-3 py-2.5 text-left border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#D4AF37] text-[#071418] border-[#D4AF37] font-semibold'
                    : 'bg-[#0E2228] text-[#F7F1E3] border-[#28434A] hover:border-[#D4AF37]/50'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] opacity-80">
                  <span>Month {m.number}</span>
                  {info?.saved && (
                    <span
                      className={`w-2 h-2 rounded-full ${active ? 'bg-[#071418]' : 'bg-emerald-400'}`}
                      title="Saved in MongoDB"
                    />
                  )}
                </div>
                <div className="text-xs sm:text-sm truncate mt-0.5">{m.name}</div>
              </button>
            );
          })}
        </div>

        {/* Status Toast */}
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

        {/* Active Month Editor */}
        <section className="rounded-2xl border border-[#28434A] bg-[#0E2228] p-5 sm:p-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold">
                {activeMonth.name} {activeMonth.hijriYear}H
              </h2>
              <p className="text-xs text-[#A8B8BC]">
                {activeMonth.saved
                  ? `Last saved: ${activeMonth.updatedAt ? new Date(activeMonth.updatedAt).toLocaleString() : 'In MongoDB'}`
                  : 'Not saved in MongoDB yet (showing draft / fallback values).'}
              </p>
            </div>
            <button
              type="button"
              disabled={saving || loading}
              onClick={handleSaveMonth}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] hover:bg-[#E6C86E] text-[#071418] font-semibold text-sm px-5 py-2.5 disabled:opacity-60 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : `Save ${activeMonth.name}`}
            </button>
          </div>

          {/* Defaults */}
          <div className="grid sm:grid-cols-3 gap-4 rounded-xl border border-[#28434A] bg-[#071418]/60 p-4">
            <div>
              <label className="block text-xs text-[#A8B8BC] mb-1.5">Default Start Date</label>
              <input
                type="date"
                value={activeMonth.defaultStart || ''}
                onChange={(e) =>
                  updateActiveMonth((m) => ({ ...m, defaultStart: e.target.value }))
                }
                className="w-full rounded-lg border border-[#28434A] bg-[#0E2228] px-3 py-2 text-sm text-[#F7F1E3]"
              />
            </div>
            <div>
              <label className="block text-xs text-[#A8B8BC] mb-1.5">Default Length (Days)</label>
              <select
                value={Number(activeMonth.defaultDays) || 29}
                onChange={(e) =>
                  updateActiveMonth((m) => ({ ...m, defaultDays: Number(e.target.value) }))
                }
                className="w-full rounded-lg border border-[#28434A] bg-[#0E2228] px-3 py-2 text-sm text-[#F7F1E3]"
              >
                <option value={29}>29 days</option>
                <option value={30}>30 days</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="button"
                onClick={handleFillDefaultCountries}
                className="w-full rounded-lg border border-[#D4AF37]/50 bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-semibold py-2.5 px-3 cursor-pointer"
              >
                Fill Missing Default Countries
              </button>
            </div>
          </div>

          {/* Add Country */}
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              maxLength={2}
              value={newCountryCode}
              onChange={(e) => setNewCountryCode(e.target.value.toUpperCase())}
              placeholder="ISO code (e.g. NG)"
              className="w-40 rounded-lg border border-[#28434A] bg-[#071418] px-3 py-2 text-xs text-[#F7F1E3] uppercase"
            />
            <button
              type="button"
              onClick={handleAddCountry}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#28434A] bg-[#142E36] hover:border-[#D4AF37]/60 px-3 py-2 text-xs cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Country
            </button>
            <span className="text-xs text-[#A8B8BC] ml-auto">
              {countryEntries.length} {countryEntries.length === 1 ? 'country' : 'countries'} configured
            </span>
          </div>

          {/* Country Table */}
          <div className="overflow-x-auto rounded-xl border border-[#28434A]">
            <table className="w-full text-sm">
              <thead className="bg-[#071418] text-[#A8B8BC] text-xs uppercase tracking-wider">
                <tr>
                  <th className="text-left px-4 py-3">Country</th>
                  <th className="text-left px-4 py-3">Start Date</th>
                  <th className="text-left px-4 py-3">Days</th>
                  <th className="text-left px-4 py-3">Confirmed</th>
                  <th className="text-right px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#28434A]">
                {countryEntries.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-xs text-[#A8B8BC]">
                      No country overrides yet. Set a default start date and click &quot;Fill Missing Default Countries&quot;, or add one manually.
                    </td>
                  </tr>
                ) : (
                  countryEntries.map(([code, entry]) => (
                    <tr key={code} className="hover:bg-[#142E36]/40">
                      <td className="px-4 py-2.5 whitespace-nowrap">
                        <span className="font-mono text-xs font-bold text-[#D4AF37] mr-2">
                          {code}
                        </span>
                        <span className="text-xs text-[#E8E2D4]">
                          {countryNames[code] || code}
                        </span>
                      </td>
                      <td className="px-4 py-2.5">
                        <input
                          type="date"
                          value={entry.start || ''}
                          onChange={(e) => handleUpdateCountry(code, 'start', e.target.value)}
                          className="rounded-lg border border-[#28434A] bg-[#071418] px-2.5 py-1.5 text-xs text-[#F7F1E3]"
                        />
                      </td>
                      <td className="px-4 py-2.5">
                        <select
                          value={Number(entry.days) || 29}
                          onChange={(e) =>
                            handleUpdateCountry(code, 'days', Number(e.target.value))
                          }
                          className="rounded-lg border border-[#28434A] bg-[#071418] px-2.5 py-1.5 text-xs text-[#F7F1E3]"
                        >
                          <option value={29}>29</option>
                          <option value={30}>30</option>
                        </select>
                      </td>
                      <td className="px-4 py-2.5">
                        <input
                          type="checkbox"
                          checked={Boolean(entry.confirmed)}
                          onChange={(e) =>
                            handleUpdateCountry(code, 'confirmed', e.target.checked)
                          }
                          className="w-4 h-4 accent-[#D4AF37] cursor-pointer"
                        />
                      </td>
                      <td className="px-4 py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleRemoveCountry(code)}
                          className="text-red-400/80 hover:text-red-300 p-1 cursor-pointer"
                          title={`Remove ${code}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
