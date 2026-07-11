import { NextRequest, NextResponse } from "next/server";
import { verifySessionToken, SESSION_COOKIE_NAME } from "@/lib/auth";

const PROTECTED_PAGE_PREFIX = "/admin/dashboard";
const PROTECTED_API_PREFIX = "/api/projects";
const PROTECTED_UPLOAD_PREFIX = "/api/upload";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const method = request.method;

  const isProtectedPage = pathname.startsWith(PROTECTED_PAGE_PREFIX);
  const isMutatingProjectsApi =
    pathname.startsWith(PROTECTED_API_PREFIX) && method !== "GET";
  const isUploadApi = pathname.startsWith(PROTECTED_UPLOAD_PREFIX);

  if (!isProtectedPage && !isMutatingProjectsApi && !isUploadApi) {
    return NextResponse.next();
  }

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const valid = token ? await verifySessionToken(token) : false;

  if (!valid) {
    if (isProtectedPage) {
      const loginUrl = new URL("/admin", request.url);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/dashboard/:path*", "/api/projects/:path*", "/api/upload/:path*"],
};
