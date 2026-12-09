import { adminAllowed } from '../../../lib/admin';
import { database } from '../../../lib/db';
const cell=(value:unknown)=>{
  const text=String(value??'');
  return '"'+(/^[\s\uFEFF]*[=+@-]|^[\t\r\n]/.test(text)?"'":'')+text.replaceAll('"','""')+'"';
};
export async function GET(request:Request) {
  if(!adminAllowed(request.headers.get('authorization'))) return new Response(null,{status:404});
  const db=await database();
  const rows=await db.query('SELECT reference, created, kind, status, payload FROM requests ORDER BY created DESC');
  const csv=['Référence,Création,Type,Statut,Société,Email',...rows.map(row=>{
    const data=JSON.parse(String(row.payload));
    return [row.reference,row.created,row.kind,row.status,data.company,data.email].map(cell).join(',');
  })].join('\r\n');
  return new Response('\uFEFF'+csv,{headers:{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="demandes-maison-zh.csv"','Cache-Control':'private, no-store'}});
}
