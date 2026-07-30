import { NextResponse } from "next/server";

// Attribue un identifiant "propriétaire" anonyme (cookie) au premier visiteur,
// afin que "Mes invitations" puisse retrouver ce qu'il a créé, sans compte ni mot de passe.
export function middleware(request) {
  const res = NextResponse.next();
  if (!request.cookies.get("invityou_owner")) {
    const token = crypto.randomUUID();
    res.cookies.set("invityou_owner", token, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 365,
      path: "/",
    });
  }
  return res;
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
};
