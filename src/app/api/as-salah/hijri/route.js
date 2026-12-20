import { NextResponse } from 'next/server';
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

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: 'Database not configured' },
      { status: 503, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
    );
  }

  const url = new URL(request.url);
  const year = Number(url.searchParams.get('year')) || 1448;
  const monthParam = url.searchParams.get('month');

  try {
    const db = await getDb();
    const collection = db.collection(HIJRI_COLLECTION);

    if (monthParam) {
      const month = Number(monthParam);
      if (!Number.isInteger(month) || month < 1 || month > 12) {
        return NextResponse.json(
          { error: 'Month must be between 1 and 12' },
          { status: 400, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
        );
      }
      const doc = await collection.findOne({ _id: buildHijriDocId(year, month) });
      if (!doc) {
        return NextResponse.json(
          { error: 'Month record not found' },
          { status: 404, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
        );
      }
      return NextResponse.json(doc, {
        status: 200,
        headers: { ...SECURITY_HEADERS, 'Cache-Control': 'private, max-age=300' },
      });
    }

    const docs = await collection
      .find({ hijriYear: year })
      .sort({ hijriMonth: 1 })
      .toArray();

    return NextResponse.json(
      { hijriYear: year, months: docs },
      {
        status: 200,
        headers: { ...SECURITY_HEADERS, 'Cache-Control': 'private, max-age=300' },
      }
    );
  } catch (err) {
    console.error('MongoDB read failed for /api/as-salah/hijri:', err);
    return NextResponse.json(
      { error: 'Database error' },
      { status: 500, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
    );
  }
}
