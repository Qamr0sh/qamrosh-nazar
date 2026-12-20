import { NextResponse } from 'next/server';
import {
  buildSessionCookieHeader,
  createSessionToken,
  isAdminAuthenticated,
  SECURITY_HEADERS,
  verifyAdminKey,
} from '@/lib/asSalahAuth';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  return NextResponse.json(
    { authenticated: isAdminAuthenticated(request) },
    { status: 200, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
  );
}

export async function POST(request) {
  if (!process.env.AS_SALAH_ADMIN_KEY_SHA256 || !process.env.AS_SALAH_SESSION_SECRET) {
    return NextResponse.json(
      { error: 'Admin auth environment variables are not configured' },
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

  const key = typeof body?.key === 'string' ? body.key : '';
  if (!verifyAdminKey(key)) {
    return NextResponse.json(
      { error: 'Invalid access key' },
      { status: 401, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'no-store' } }
    );
  }

  const token = createSessionToken();
  return NextResponse.json(
    { authenticated: true },
    {
      status: 200,
      headers: {
        ...SECURITY_HEADERS,
        'Cache-Control': 'no-store',
        'Set-Cookie': buildSessionCookieHeader(token),
      },
    }
  );
}
