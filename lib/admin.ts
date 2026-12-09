import { timingSafeEqual, createHash } from 'node:crypto';
export function adminAllowed(authorization:string|null) {
  const user=process.env.MAISON_ADMIN_USER;
  const password=process.env.MAISON_ADMIN_PASSWORD;
  if(!user || !password || password.length<20 || !authorization?.startsWith('Basic ')) return false;
  const digest=(value:string)=>createHash('sha256').update(value).digest();
  return timingSafeEqual(digest(Buffer.from(authorization.slice(6),'base64').toString('utf8')),digest(user+':'+password));
}
