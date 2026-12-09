import { z } from 'zod';
import { formulas } from './catalog';
const line = z.string().trim().max(200).default('');
const date = z.union([z.literal(''),z.iso.date()]).default('');
const list = z.array(z.string().trim().min(1).max(200)).max(40).default([]);
export const requestSchema = z.strictObject({
  kind:z.enum(['devis','reservation','detailed']),
  audience:z.enum(['particulier','professionnel']).optional(),
  role:line,
  profile:z.enum(['Entreprise','Particulier','Agence événementielle']),
  event:z.enum(['corporate','wedding','private','chef']),
  date,alternate:date,flexible:z.boolean().default(false), hours:line,city:z.string().trim().min(1).max(200),
  postal:line,venue:line,setting:line,multiDay:z.boolean().default(false),
  adults:z.number().int().min(1).max(10000),children:z.number().int().min(0).max(9999).default(0),countType:line,format:line,logistics:line,
  formula:z.enum(['','plat-central','a-l-assiette','autre','conseil']).default(''),preferences:list,
  dietary:z.string().trim().max(800).default(''),services:list,budget:line,budgetUnit:line,inspiration:line,
  firstName:z.string().trim().min(1).max(200),lastName:z.string().trim().min(1).max(200),
  email:z.email().max(200),phone:line,company:line,channel:line,message:z.string().trim().max(1000).default(''),
  marketing:z.boolean().default(false),privacy:z.literal(true),website:z.literal('').default(''),
  notebook:z.array(z.object({id:z.string().max(210),label:z.string().max(200),category:z.string().max(80),note:z.string().max(300).optional()})).max(30).default([]),
}).superRefine((value, ctx)=>{
  if(value.audience==='professionnel'&&(value.event!=='corporate'||value.profile!=='Entreprise'||!value.company)) ctx.addIssue({code:'custom',path:['company'],message:'Société requise'});
  if(value.audience==='particulier'&&(value.event==='corporate'||value.profile!=='Particulier')) ctx.addIssue({code:'custom',path:['event'],message:'Projet particulier requis'});
  if(value.kind==='reservation'&&!value.date) ctx.addIssue({code:'custom',path:['date'],message:'Date requise'});
  if(value.adults+value.children>10000)ctx.addIssue({code:'custom',path:['adults'],message:'Nombre de convives invalide'});
  if(value.event==='chef'&&Object.hasOwn(formulas,value.formula))ctx.addIssue({code:'custom',path:['formula'],message:'Chef à domicile sur devis'});
});
