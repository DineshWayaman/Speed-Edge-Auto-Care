import { auth } from "@/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ADMIN_ROUTES = ["/admin", "/api/admin"];
const AUTH_REQUIRED_ROUTES = [
  "/account",
  "/checkout",
  "/orders",
  "/api/cart",
  "/api/orders",
  "/api/addresses",
  "/api/users/me",
];

const SECURITY_HEADERS = {
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "X-XSS-Protection": "1; mode=block",
} as const;

export default auth(async (req: NextRequest & { auth: { user?: { role?: string } } | null }) => {
  const { pathname } = req.nextUrl;
  const session = req.auth;

  const response = NextResponse.next();

  // Inject security headers on every response
  Object.entries(SECURITY_HEADERS).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  // Only set HSTS in production
  if (process.env.NODE_ENV === "production") {
    response.headers.set(
      "Strict-Transport-Security",
      "max-age=63072000; includeSubDomains; preload"
    );
  }

  const isAdminRoute = ADMIN_ROUTES.some((r) => pathname.startsWith(r));
  const isAuthRequired = AUTH_REQUIRED_ROUTES.some((r) =>
    pathname.startsWith(r)
  );

  // Admin routes: require ADMIN or SUPER_ADMIN role
  if (isAdminRoute) {
    if (!session?.user) {
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
    const role = session.user.role;
    if (role !== "ADMIN" && role !== "SUPER_ADMIN") {
      return new NextResponse("Forbidden", { status: 403 });
    }
    return response;
  }

  // Auth-required routes: any authenticated user
  if (isAuthRequired && !session?.user) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return response;
});

export const config = {
  matcher: [
    "/admin/:path*",
    "/account/:path*",
    "/checkout/:path*",
    "/orders/:path*",
    "/api/admin/:path*",
    "/api/cart/:path*",
    "/api/orders/:path*",
    "/api/addresses/:path*",
    "/api/users/me/:path*",
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
