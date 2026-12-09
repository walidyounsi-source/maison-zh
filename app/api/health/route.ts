import { database } from '../../../lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const headers={'Cache-Control':'no-store'};
  try {
    const db=await database();
    await db.query('SELECT 1');
    return Response.json({status:'ok'},{headers});
  } catch {
    return Response.json({status:'unavailable'},{status:503,headers});
  }
}
