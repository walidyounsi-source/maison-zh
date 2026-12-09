import { NextResponse, type NextRequest } from 'next/server';
import { adminAllowed } from './lib/admin';
export function proxy(request:NextRequest) {
  if(!process.env.MAISON_ADMIN_USER || !process.env.MAISON_ADMIN_PASSWORD || process.env.MAISON_ADMIN_PASSWORD.length<20)
    return new NextResponse('Espace de gestion désactivé.',{status:404});
  if(!adminAllowed(request.headers.get('authorization')))
    return new NextResponse('Authentification requise.',{status:401,headers:{'WWW-Authenticate':'Basic realm="Maison ZH"','Cache-Control':'no-store'}});
  const response=NextResponse.next();
  response.headers.set('Cache-Control','private, no-store');
  return response;
}
export const config={matcher:['/admin/:path*']};
