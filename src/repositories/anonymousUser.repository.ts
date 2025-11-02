import { eq } from 'drizzle-orm';
import type { ResultSetHeader } from 'mysql2';
import db from '@/lib/drizzle';
import { anonymousUsers, type AnonymousUser } from '@/db/schema/anonymousUsers';

export const getAnonymousUserByFingerprint = async (deviceId: string) => {
  const result = await db
    .select()
    .from(anonymousUsers)
    .where(eq(anonymousUsers.deviceId, deviceId));
  return result[0] ?? null;
};

export const createAnonymousUser = async (
  fingerprint: string,
  deviceId: string,
  userData?: Record<string, unknown>
): Promise<AnonymousUser> => {
  const result = await db
    .insert(anonymousUsers)
    .values({
      fingerprint,
      deviceId,
      userId: crypto.randomUUID(),
      userData: userData ?? null,
    });

  const insertId =
    (result as unknown as ResultSetHeader).insertId ??
    (Array.isArray(result) && (result as any)[0]?.insertId) ??
    null;

  if (!insertId) {
    throw new Error('Failed to retrieve insertId from anonymous_users insert');
  }

  const rows = await db
    .select()
    .from(anonymousUsers)
    .where(eq(anonymousUsers.id, insertId));

  const row = rows[0];
  if (!row) {
    throw new Error('Inserted anonymous user not found by insertId');
  }

  return row;
};
