import { NextResponse } from 'next/server';
import fallbackRamadanConfig from '@/data/ramadan-1448.json';
import { getDb, isMongoConfigured } from '@/lib/mongodb';
import { isValidApiKey, SECURITY_HEADERS } from '@/lib/asSalahAuth';
import { buildHijriDocId, HIJRI_COLLECTION } from '@/lib/hijriConstants';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const expectedKey = process.env.AS_SALAH_API_KEY;
  if (!expectedKey) {
    return NextResponse.json(
      { error: 'Endpoint not configured' },
      { status: 503, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
    );
  }

  const providedKey = request.headers.get('x-api-key');
  if (!isValidApiKey(providedKey, expectedKey)) {
    return NextResponse.json(
      { error: 'Forbidden' },
      { status: 403, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
    );
  }

  const url = new URL(request.url);
  const yearParam = Number(url.searchParams.get('year')) || fallbackRamadanConfig.hijriYear || 1448;

  if (isMongoConfigured()) {
    try {
      const db = await getDb();
      const doc = await db
        .collection(HIJRI_COLLECTION)
        .findOne({ _id: buildHijriDocId(yearParam, 9) });

      if (doc && doc.defaultStart) {
        return NextResponse.json(
          {
            hijriYear: doc.hijriYear,
            hijriMonth: 9,
            defaultStart: doc.defaultStart,
            defaultDays: doc.defaultDays ?? 29,
            updatedAt: doc.updatedAt || new Date().toISOString(),
            countries: doc.countries || {},
            source: 'mongodb',
          },
          {
            status: 200,
            headers: {
              ...SECURITY_HEADERS,
              'Cache-Control': 'private, max-age=300',
            },
          }
        );
      }
    } catch (err) {
      console.error('MongoDB read failed for /api/as-salah/ramadan, falling back to static JSON:', err);
    }
  }

  return NextResponse.json(
    {
      ...fallbackRamadanConfig,
      hijriMonth: 9,
      source: 'fallback_json',
    },
    {
      status: 200,
      headers: {
        ...SECURITY_HEADERS,
        'Cache-Control': 'private, max-age=300',
      },
    }
  );
}
