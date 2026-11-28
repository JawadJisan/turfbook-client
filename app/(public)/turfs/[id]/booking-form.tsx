// booking form (client component, কারণ click ও state আছে)

"use client"

import { createBooking } from "@/lib/actions/bookings"
import { useSession } from "@/lib/auth-client"
import { SLOTS, type CurrentUser } from "@/lib/types"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"

export function BookingForm({ turfId }: { turfId: string }) {
    const { data: session, isPending } = useSession()
    const user = session?.user as CurrentUser | undefined
    const pathname = usePathname()
    const router = useRouter()
    const [loading, setLoading] = useState(false)

    if (isPending) return <div className="card p-5">Loading...</div>

    // Login না থাকলে sign in, তারপর আবার এই page-এ ফেরত
    if (!user) {
        return (
            <div className="card p-5">
                <p className="mb-3">Sign in to book this turf.</p>
                <Link href={`/sign-in?redirect=${pathname}`} className="btn-primary w-full">Sign in to Book</Link>
            </div>
        )
    }
    // এটা শুধু UI; server-এও verifyPlayer আছে
    if (user.role !== "player") return <div className="card p-5">Only players can book a turf.</div>

    // preventDefault: page reload আটকায়। Object.fromEntries(new FormData): input-এর name থেকে object
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>

        setLoading(true)
        const result = await createBooking({
            turfId,
            date: data.date,
            slot: data.slot,
            phone: data.phone,
            note: data.note,
        })
        setLoading(false)

        if (result.insertedId) {
            toast.success("Booking request sent")
            router.push("/dashboard/player/bookings")
        } else {
            toast.error(result.message)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="card flex flex-col gap-4 p-5">
            <h2 className="text-lg font-bold">Book a slot</h2>
            <label>
                <span className="label">Date</span>
                <input className="input" type="date" name="date" required min={new Date().toLocaleDateString("en-CA")} />
            </label>
            <label>
                <span className="label">Time slot</span>
                <select className="input" name="slot" required>
                    {SLOTS.map((slot) => <option key={slot}>{slot}</option>)}
                </select>
            </label>
            <label>
                <span className="label">Phone</span>
                <input className="input" name="phone" required pattern="[0-9+\- ]{6,20}" defaultValue={user.phone || ""} />
            </label>
            <label>
                <span className="label">Message (optional)</span>
                <textarea className="input" name="note" rows={3} />
            </label>
            <button className="btn-primary" disabled={loading}>{loading ? "Sending..." : "Request Booking"}</button>
        </form>
    )
}
