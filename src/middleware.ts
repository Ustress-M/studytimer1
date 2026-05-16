export { auth as middleware } from "@/lib/auth";

export const config = {
  matcher: ["/dashboard/:path*", "/stats/:path*", "/settings/:path*"],
};
