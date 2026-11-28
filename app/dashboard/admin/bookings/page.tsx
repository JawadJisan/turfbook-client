// সব booking, শুধু দেখা

import { Badge, EmptyState, PageTitle, TableCard } from "@/components/ui"
import { getAllBookings } from "@/lib/api/admin"

export default async function AdminBookingsPage() {
    const bookings = await getAllBookings()

    return (
        <>
            <PageTitle title="All Bookings" />
            {bookings.length === 0 ? (
                <EmptyState message="No bookings yet." />
            ) : (
                <TableCard>
                    <table className="table">
                        <thead><tr><th>Turf</th><th>Player</th><th>Date & slot</th><th>Price</th><th>Status</th><th>Payment</th></tr></thead>
                        <tbody>
                            {bookings.map((b) => (
                                <tr key={b._id}>
                                    <td>{b.turfName}</td>
                                    <td>{b.playerName}</td>
                                    <td>{b.date} · {b.slot}</td>
                                    <td>${b.price}</td>
                                    <td><Badge value={b.status} /></td>
                                    <td><Badge value={b.paymentStatus} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </TableCard>
            )}
        </>
    )
}
