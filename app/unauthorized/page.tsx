// অনুমতি না থাকলে

import Link from "next/link"

export default function UnauthorizedPage() {
    return (
        <div className="grid min-h-screen place-items-center p-6 text-center">
            <div>
                <p className="text-5xl">🚫</p>
                <h1 className="h-title mt-3">Access denied</h1>
                <p className="mt-2 text-slate-500">You do not have permission to view this page.</p>
                <Link href="/" className="btn-primary mt-5">Back to Home</Link>
            </div>
        </div>
    )
}
