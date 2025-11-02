import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const r = await fetch(`${process.env.APP_URL || 'http://nginx'}/api/payments/request`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
    credentials: 'include'
  });
  const data = await r.json();
  return NextResponse.json(data);
}
