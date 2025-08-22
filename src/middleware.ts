import { auth } from "./auth"
 
export default auth((req) => {
  // req.auth contains the session
  const { nextUrl } = req
  const isLoggedIn = !!req.auth
  
  // Public routes accessible to all users
  if (nextUrl.pathname === "/" || 
      nextUrl.pathname.startsWith("/products") || 
      nextUrl.pathname === "/login" ||
      nextUrl.pathname.startsWith("/api/products")) {
    return null
  }

  // Protected routes only accessible to authenticated users
  if (nextUrl.pathname.startsWith("/dashboard")) {
    if (!isLoggedIn) {
      return Response.redirect(new URL("/login", nextUrl))
    }
    return null
  }

  // Default: allow the request
  return null
})

// Optionally configure middleware to run on specific paths
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
