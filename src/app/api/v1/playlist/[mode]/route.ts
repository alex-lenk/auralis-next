import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { rateLimit } from '@/shared/server/rateLimit';
import { generatePlaylist } from '@/services/stream.service';
import { getAnonymousUserByFingerprint } from '@/repositories/anonymousUser.repository';

export const dynamic = 'force-dynamic';

const ParamsSchema = z.object({
  mode: z.string().min(1),
});

const QuerySchema = z.object({
  start: z.coerce.number().int().nonnegative().default(0),
  deviceId: z.string().min(1, 'deviceId is required'),
});

export async function GET(
  req: NextRequest,
  ctx: { params: Promise<{ mode: string }> }
) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';
  const { allowed } = rateLimit({ key: `${ip}|playlist`, limit: 100, windowMs: 60_000 });
  if (!allowed) return NextResponse.json({ error: 'Too many requests' }, { status: 429 });

  const rawParams = await ctx.params;
  const p = ParamsSchema.safeParse(rawParams);
  if (!p.success) return NextResponse.json({ error: 'Invalid mode' }, { status: 400 });
  const mode = p.data.mode;

  const { searchParams } = new URL(req.url);
  const q = QuerySchema.safeParse({
    start: searchParams.get('start'),
    deviceId: searchParams.get('deviceId'),
  });
  if (!q.success) {
    return NextResponse.json({ error: q.error.issues[0]?.message ?? 'Invalid query' }, { status: 400 });
  }
  const { start, deviceId } = q.data;

  const user = await getAnonymousUserByFingerprint(deviceId);
  if (!user) return NextResponse.json({ error: 'Access denied. Invalid deviceId' }, { status: 403 });

  try {
    const playlist = await generatePlaylist(mode, start);
    return new NextResponse(playlist, {
      status: 200,
      headers: {
        'Content-Type': 'application/vnd.apple.mpegurl',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Error generating playlist' }, { status: 500 });
  }
}
