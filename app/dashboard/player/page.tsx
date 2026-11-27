import { PageTitle, StatCard } from "@/components/ui"
import { getMyBookings } from "@/lib/api/bookings"

export default async function PlayerOverview() {
    const bookings = await getMyBookings()
    const count = (status: string) => bookings.filter((b) => b.status === status).length

    return (
        <>
            <PageTitle title="Player Dashboard" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard label="Total Bookings" value={bookings.length} />
                <StatCard label="Pending" value={count("pending")} />
                <StatCard label="Confirmed" value={count("confirmed")} />
                <StatCard label="Completed" value={count("completed")} />
            </div>
        </>
    )
}
