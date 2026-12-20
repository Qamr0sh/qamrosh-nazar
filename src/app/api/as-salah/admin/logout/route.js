import { NextResponse } from 'next/server';
import { buildClearSessionCookieHeader, SECURITY_HEADERS } from '@/lib/asSalahAuth';

export const dynamic = 'force-dynamic';

export async function POST() {
  return NextResponse.json(
    { authenticated: false },
    {
      status: 200,
      headers: {
        ...SECURITY_HEADERS,
        'Cache-Control': 'no-store',
        'Set-Cookie': buildClearSessionCookieHeader(),
      },
    }
  );
}
