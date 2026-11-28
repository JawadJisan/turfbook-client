// Next.js-এর বিশেষ file: 404 হলে

import Link from "next/link"

export default function NotFound() {
    return (
        <div className="grid min-h-screen place-items-center p-6 text-center">
            <div>
                <p className="text-5xl">🥅</p>
                <h1 className="h-title mt-3">404 — Page not found</h1>
                <Link href="/" className="btn-primary mt-5">Back to Home</Link>
            </div>
        </div>
    )
}
