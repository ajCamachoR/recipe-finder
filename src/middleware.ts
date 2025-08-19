import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  // Ex: check token in cookies
  const token = req.cookies.get("token");
  const { pathname } = req.nextUrl;

  // // If not redirect to login
  // if (!token && pathname !== "/login") {
  //   return NextResponse.redirect(new URL("/login", req.url));
  // }

  // // If logged go to dashboard
  // if (token && pathname === "/login") {
  //   return NextResponse.redirect(new URL("/dashboard", req.url));
  // }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|favicon.ico).*)"],
};
