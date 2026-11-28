// owner overview।  filter = বাছাই, reduce = যোগফল

import { PageTitle, StatCard } from "@/components/ui"
import { getOwnerBookings } from "@/lib/api/bookings"
import { getMyTurfs } from "@/lib/api/turfs"

export default async function OwnerOverview() {
    const [turfs, bookings] = await Promise.all([getMyTurfs(), getOwnerBookings()])

    return (
        <>
            <PageTitle title="Owner Dashboard" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard label="My Turfs" value={turfs.length} />
                <StatCard label="Approved" value={turfs.filter((t) => t.status === "approved").length} />
                <StatCard label="Pending Requests" value={bookings.filter((b) => b.status === "pending").length} />
                <StatCard label="Earnings" value={`$${bookings.filter((b) => b.paymentStatus === "paid").reduce((sum, b) => sum + b.price, 0)}`} />
            </div>
        </>
    )
}
