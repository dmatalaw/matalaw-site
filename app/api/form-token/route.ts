import { issueToken } from '@/lib/security/form-token';

export const dynamic = 'force-dynamic';

/** Issues a signed timestamp used by the anti-bot check in /api/inquiry. Contains no personal data. */
export function GET() {
  return Response.json({ token: issueToken() }, { headers: { 'Cache-Control': 'no-store' } });
}
