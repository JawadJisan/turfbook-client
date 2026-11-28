// Stripe থেকে এখানে ফেরে; URL-এর session_id দিয়ে server যাচাই করে

import { checkoutVerify } from "@/lib/actions/payments"
import { requireRole } from "@/lib/core/server"
import Link from "next/link"
import { notFound } from "next/navigation"

export default async function PaymentSuccessPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
    await requireRole("player")
    const { session_id } = await searchParams
    if (!session_id) notFound()

    // Express server Stripe থেকে যাচাই করে payment save করে
    const payment = await checkoutVerify(session_id)

    return (
        <div className="grid min-h-screen place-items-center p-4">
            <div className="card w-full max-w-md p-8 text-center">
                {payment.transactionId ? (
                    <>
                        <p className="text-5xl">✅</p>
                        <h1 className="h-title mt-3">Payment successful</h1>
                        <p className="mt-2 text-slate-600">${payment.amount} paid for {payment.turfName}</p>
                        <p className="mt-3 break-all font-mono text-xs text-slate-500">{payment.transactionId}</p>
                    </>
                ) : (
                    <h1 className="h-title">{payment.message || "Payment could not be verified"}</h1>
                )}
                <Link href="/dashboard/player/bookings" className="btn-primary mt-6">Go to My Bookings</Link>
            </div>
        </div>
    )
}
