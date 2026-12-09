import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { adminAllowed } from '../../lib/admin';
import { database, statuses } from '../../lib/db';
import { Intro } from '../../components/ui';

async function authorize() {if(!adminAllowed((await headers()).get('authorization'))) notFound();}
async function update(form:FormData) {
  'use server';
  await authorize();
  const values=z.object({reference:z.string().regex(/^ZH-[A-F0-9-]{36}$/),status:z.enum(statuses),notes:z.string().max(3000)}).parse(Object.fromEntries(['reference','status','notes'].map(key=>[key,form.get(key)])));
  const db=database();
  db.exec('BEGIN IMMEDIATE');
  try {
    db.prepare('UPDATE requests SET status=?,notes=? WHERE reference=?').run(values.status,values.notes,values.reference);
    db.prepare('INSERT INTO changes(reference,created,status) VALUES(?,?,?)').run(values.reference,new Date().toISOString(),values.status);
    db.exec('COMMIT');
  } catch(error) {db.exec('ROLLBACK');throw error;}
  revalidatePath('/admin');
}
async function block(form:FormData) {
  'use server';
  await authorize();
  const date=z.iso.date().parse(form.get('date'));
  const db=database();
  if(form.get('operation')==='remove') db.prepare('DELETE FROM blocked_dates WHERE date=?').run(date);
  else db.prepare('INSERT OR IGNORE INTO blocked_dates VALUES(?)').run(date);
  revalidatePath('/admin');
}
export default async function Admin({searchParams}:{searchParams:Promise<{q?:string,status?:string}>}) {
  await authorize();
  const {q,status}=await searchParams;
  const db=database();
  const rows=db.prepare(`SELECT * FROM requests WHERE (? = '' OR status = ?) AND (instr(lower(reference),?)>0 OR instr(lower(payload),?)>0) ORDER BY created DESC LIMIT 100`)
    .all(status||'',status||'',(q||'').toLowerCase().slice(0,200),(q||'').toLowerCase().slice(0,200));
  const dates=db.prepare('SELECT * FROM blocked_dates ORDER BY date').all();
  return <><Intro title="Gestion Maison ZH"/><section className="wrap section"><form className="fields"><label>Rechercher<input name="q" defaultValue={q}/></label><label>Statut<select name="status" defaultValue={status}><option value="">Tous</option>{statuses.map(s=><option key={s}>{s}</option>)}</select></label><button className="button">Filtrer</button></form>
    <p>{rows.length} demande(s) affichée(s), les plus récentes d’abord. <a href="/admin/export">Exporter en CSV</a></p>
    <h2>Dates bloquées</h2><form action={block} className="actions"><label>Date<input name="date" type="date" required/></label><button className="button" name="operation" value="add">Bloquer</button></form>
    {dates.map(d=><form action={block} className="actions" key={String(d.date)}><input type="hidden" name="date" value={String(d.date)}/><span>{String(d.date)}</span><button className="secondary" name="operation" value="remove">Retirer</button></form>)}
    <h2>Demandes</h2>{rows.map(row=>{
      const reference=String(row.reference);
      const history=db.prepare('SELECT created,status FROM changes WHERE reference=? ORDER BY id DESC').all(reference);
      return <details className="faq" key={reference}><summary>{reference} · {String(row.kind)} · {String(row.status)}</summary><pre>{JSON.stringify(JSON.parse(String(row.payload)),null,2)}</pre><pre>{JSON.stringify(JSON.parse(String(row.estimate)),null,2)}</pre><ul>{history.map((h,i)=><li key={i}>{String(h.created)} — {String(h.status)}</li>)}</ul><form action={update}><input type="hidden" name="reference" value={reference}/><label>Statut<select aria-label="Statut de la demande" name="status" defaultValue={String(row.status)}>{statuses.map(s=><option key={s}>{s}</option>)}</select></label><label>Notes internes<textarea name="notes" defaultValue={String(row.notes)} maxLength={3000}/></label><button className="button">Enregistrer</button></form></details>;
    })}</section></>;
}
