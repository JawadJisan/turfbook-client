// Next.js 16-এ middleware-এর নতুন নাম proxy।
// Login ছাড়া private page-এ এলে sign-in-এ পাঠায়, পরে আগের page-এ ফিরিয়ে আনে।
// এটা শুধু প্রাথমিক check; আসল নিরাপত্তা layout আর Express server-এ।
import { getSessionCookie } from "better-auth/cookies"
import { NextRequest, NextResponse } from "next/server"

// cookie থাকলে যেতে দিই; না থাকলে কোথায় যেতে চেয়েছিল তা redirect-এ রেখে sign-in-এ
export function proxy(request: NextRequest) {
    if (getSessionCookie(request)) return NextResponse.next()

    const url = new URL("/sign-in", request.url)
    url.searchParams.set("redirect", request.nextUrl.pathname + request.nextUrl.search)
    return NextResponse.redirect(url)
}

// শুধু এই path গুলোতে proxy চলবে
export const config = { matcher: ["/dashboard/:path*", "/payment/:path*"] }
