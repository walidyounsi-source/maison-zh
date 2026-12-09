import { createHash, randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { capacityMessage, estimate, extras, formulas, inclusions, version, type Formula } from '../../../lib/catalog';
import { database } from '../../../lib/db';
import { requestSchema } from '../../../lib/request';
export const runtime = 'nodejs';
const fail = (error:string,status:number)=>NextResponse.json({error},{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request) {
  const origin=request.headers.get('origin');
  const host=request.headers.get('host');
  if(origin&&(!URL.canParse(origin)||new URL(origin).host!==host)) return fail('Origine non autorisée.',403);
  if(!request.headers.get('content-type')?.toLowerCase().startsWith('application/json'))return fail('Format attendu : JSON.',415);
  if(Number(request.headers.get('content-length'))>24576) return fail('Demande trop volumineuse.',413);
  let body:unknown;
  try {
    const reader=request.body?.getReader();
    if(!reader) return fail('Demande vide.',400);
    const chunks:Uint8Array[]=[];
    let size=0;
    while(true) {
      const {done,value}=await reader.read();
      if(done) break;
      size+=value.length;
      if(size>24576){await reader.cancel();return fail('Demande trop volumineuse.',413);}
      chunks.push(value);
    }
    body=JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {return fail('Demande illisible.',400);}
  const parsed=requestSchema.safeParse(body);
  if(!parsed.success) return fail('Vérifiez les coordonnées, le profil, le lieu, les dates et le nombre de convives.',422);
  const {website: _website,...data}=parsed.data;
  try {
    const db=await database();
    const now=Date.now();
    const start=Math.floor(now/600000)*600000;
    const key=createHash('sha256').update(data.email.toLowerCase()+':'+start).digest('hex');
    await db.query('DELETE FROM submission_limits WHERE expires <= ?', now);
    const bump='INSERT INTO submission_limits VALUES (?,1,?) ON CONFLICT(key) DO UPDATE SET count=submission_limits.count+1 RETURNING count';
    const [global]=await db.query(bump,'global:'+start,start+600000);
    const [perAddress]=await db.query(bump,key,start+600000);
    if(Number(global?.count)>100||Number(perAddress?.count)>5) return fail('Trop de demandes. Réessayez dans quelques minutes.',429);
    if(data.date&&(await db.query('SELECT date FROM blocked_dates WHERE date=?',data.date)).length) return fail('Cette date est bloquée. Choisissez une autre date ou contactez Maison ZH.',409);
    const guests=data.adults+data.children;
    const snapshot={
      version,guests,capacityNote:capacityMessage(data.event,guests),inclusions,extras,
      calculation:Object.hasOwn(formulas,data.formula)?estimate(data.event,data.formula as Formula,guests,true):null,
    };
    const reference='ZH-'+randomUUID().toUpperCase();
    await db.query('INSERT INTO requests(reference,created,kind,status,payload,estimate) VALUES(?,?,?,?,?,?)',
      reference,new Date().toISOString(),data.kind,'Demande reçue',JSON.stringify(data),JSON.stringify(snapshot));
    return NextResponse.json({reference},{status:201,headers:{'Cache-Control':'no-store'}});
  } catch {
    return fail('Enregistrement indisponible. Réessayez ou contactez Maison ZH.',503);
  }
}
