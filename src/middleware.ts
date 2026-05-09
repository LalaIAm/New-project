export { default } from "next-auth/middleware";

export const config = {
  matcher: ["/trips/:path*", "/api/trips/:path*"]
};
