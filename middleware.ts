// middleware.ts
import { NextResponse} from "next/server";

export function middleware() {
  return NextResponse.next();
}

export const config = {
  matcher: [
    // stessa config di prima: si applica a tutte le route tranne statiche, immagini, favicon, ecc.
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
