import { NextResponse } from 'next/server';
import { getDb, isMongoConfigured } from '@/lib/mongodb';
import { isAdminAuthenticated, SECURITY_HEADERS } from '@/lib/asSalahAuth';
import {
  buildHijriDocId,
  HIJRI_COLLECTION,
  HIJRI_MONTHS,
  ISO_COUNTRY_RE,
  ISO_DATE_RE,
} from '@/lib/hijriConstants';
import fallbackRamadanConfig from '@/data/ramadan-1448.json';

export const dynamic = 'force-dynamic';

function unauthorized() {
  return NextResponse.json(
    { error: 'Unauthorized' },
    { status: 401, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
  );
}

export async function GET(request) {
  if (!isAdminAuthenticated(request)) return unauthorized();

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: 'MONGODB_URI is not configured' },
      { status: 503, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
    );
  }

  const url = new URL(request.url);
  const year = Number(url.searchParams.get('year')) || 1448;

  try {
    const db = await getDb();
    const docs = await db
      .collection(HIJRI_COLLECTION)
      .find({ hijriYear: year })
      .sort({ hijriMonth: 1 })
      .toArray();

    const byMonth = new Map(docs.map((d) => [Number(d.hijriMonth), d]));
    const months = HIJRI_MONTHS.map((m) => {
      const existing = byMonth.get(m.number);
      if (existing) {
        return {
          hijriYear: existing.hijriYear,
          hijriMonth: m.number,
          name: m.name,
          defaultStart: existing.defaultStart || '',
          defaultDays: existing.defaultDays ?? 29,
          updatedAt: existing.updatedAt || null,
          countries: existing.countries || {},
          saved: true,
        };
      }
      if (year === 1448 && m.number === 9) {
        return {
          hijriYear: 1448,
          hijriMonth: 9,
          name: m.name,
          defaultStart: fallbackRamadanConfig.defaultStart,
          defaultDays: fallbackRamadanConfig.defaultDays,
          updatedAt: null,
          countries: fallbackRamadanConfig.countries,
          saved: false,
        };
      }
      return {
        hijriYear: year,
        hijriMonth: m.number,
        name: m.name,
        defaultStart: '',
        defaultDays: 29,
        updatedAt: null,
        countries: {},
        saved: false,
      };
    });

    return NextResponse.json(
      { hijriYear: year, months },
      { status: 200, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    console.error('Admin GET /api/as-salah/admin/hijri error:', err);
    return NextResponse.json(
      { error: 'Database error' },
      { status: 500, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
    );
  }
}

export async function PUT(request) {
  if (!isAdminAuthenticated(request)) return unauthorized();

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: 'MONGODB_URI is not configured' },
      { status: 503, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON body' },
      { status: 400, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
    );
  }

  const hijriYear = Number(body?.hijriYear);
  const hijriMonth = Number(body?.hijriMonth);
  const defaultStart = typeof body?.defaultStart === 'string' ? body.defaultStart.trim() : '';
  const defaultDays = Number(body?.defaultDays);
  const rawCountries = body?.countries && typeof body.countries === 'object' ? body.countries : {};

  if (!Number.isInteger(hijriYear) || hijriYear < 1400 || hijriYear > 1600) {
    return NextResponse.json(
      { error: 'hijriYear must be an integer between 1400 and 1600' },
      { status: 400, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
    );
  }

  if (!Number.isInteger(hijriMonth) || hijriMonth < 1 || hijriMonth > 12) {
    return NextResponse.json(
      { error: 'hijriMonth must be an integer between 1 and 12' },
      { status: 400, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
    );
  }

  if (defaultStart && !ISO_DATE_RE.test(defaultStart)) {
    return NextResponse.json(
      { error: 'defaultStart must be YYYY-MM-DD' },
      { status: 400, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
    );
  }

  if (defaultDays !== 29 && defaultDays !== 30) {
    return NextResponse.json(
      { error: 'defaultDays must be 29 or 30' },
      { status: 400, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
    );
  }

  const sanitizedCountries = {};
  for (const [codeRaw, entry] of Object.entries(rawCountries)) {
    const code = codeRaw.trim().toUpperCase();
    if (!ISO_COUNTRY_RE.test(code) || !entry || typeof entry !== 'object') continue;
    const start = typeof entry.start === 'string' ? entry.start.trim() : '';
    const days = Number(entry.days);
    if (!start || !ISO_DATE_RE.test(start)) {
      return NextResponse.json(
        { error: `Invalid start date for ${code}. Expected YYYY-MM-DD.` },
        { status: 400, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
      );
    }
    if (days !== 29 && days !== 30) {
      return NextResponse.json(
        { error: `Invalid days for ${code}. Expected 29 or 30.` },
        { status: 400, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
      );
    }
    sanitizedCountries[code] = {
      start,
      days,
      confirmed: Boolean(entry.confirmed),
    };
  }

  const updatedAt = new Date().toISOString();
  const docId = buildHijriDocId(hijriYear, hijriMonth);

  try {
    const db = await getDb();
    await db.collection(HIJRI_COLLECTION).updateOne(
      { _id: docId },
      {
        $set: {
          hijriYear,
          hijriMonth,
          defaultStart,
          defaultDays,
          countries: sanitizedCountries,
          updatedAt,
        },
      },
      { upsert: true }
    );

    return NextResponse.json(
      {
        ok: true,
        id: docId,
        updatedAt,
      },
      { status: 200, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    console.error('Admin PUT /api/as-salah/admin/hijri error:', err);
    return NextResponse.json(
      { error: 'Database error' },
      { status: 500, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
    );
  }
}
