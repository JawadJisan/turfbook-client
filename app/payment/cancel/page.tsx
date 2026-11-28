// payment বাতিল করলে; database-এ কিছু বদলায় না

import Link from "next/link"

export default function PaymentCancelPage() {
    return (
        <div className="grid min-h-screen place-items-center p-4">
            <div className="card w-full max-w-md p-8 text-center">
                <h1 className="h-title">Payment cancelled</h1>
                <p className="mt-2 text-slate-600">No money was taken. You can try again any time.</p>
                <Link href="/dashboard/player/bookings" className="btn-primary mt-6">Try again</Link>
            </div>
        </div>
    )
}
