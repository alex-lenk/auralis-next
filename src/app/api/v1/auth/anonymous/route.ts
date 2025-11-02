import { NextRequest, NextResponse } from 'next/server';
import { createAnonymousUser, getAnonymousUserByFingerprint } from '@/repositories/anonymousUser.repository';

export async function POST(req: NextRequest) {
  try {
    const { fingerprint, deviceId, userData } = await req.json();

    if (!deviceId) {
      return NextResponse.json({ error: 'Fingerprint is required' }, { status: 400 });
    }

    let user = await getAnonymousUserByFingerprint(deviceId);

    if (!user) {
      user = await createAnonymousUser(fingerprint, deviceId, userData);
    }

    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    console.error('registerAnonymous error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
