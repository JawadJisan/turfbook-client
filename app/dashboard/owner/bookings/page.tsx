// owner-এর কাছে আসা অনুরোধ; status অনুযায়ী button

import { ActionButton } from "@/components/action-button"
import { Badge, EmptyState, PageTitle, TableCard } from "@/components/ui"
import { setBookingStatus } from "@/lib/actions/bookings"
import { getOwnerBookings } from "@/lib/api/bookings"

export default async function OwnerBookingsPage() {
    const bookings = await getOwnerBookings()

    return (
        <>
            <PageTitle title="Booking Requests" />
            {bookings.length === 0 ? (
                <EmptyState message="No booking requests yet." />
            ) : (
                <TableCard>
                    <table className="table">
                        <thead><tr><th>Player</th><th>Turf</th><th>Date & slot</th><th>Status</th><th>Payment</th><th>Actions</th></tr></thead>
                        <tbody>
                            {bookings.map((b) => (
                                <tr key={b._id}>
                                    <td>
                                        <p className="font-semibold">{b.playerName}</p>
                                        <p className="text-xs text-slate-500">{b.phone}</p>
                                        {b.note ? <p className="text-xs italic text-slate-500">{b.note}</p> : null}
                                    </td>
                                    <td>{b.turfName}</td>
                                    <td>{b.date}<br /><span className="text-xs text-slate-500">{b.slot}</span></td>
                                    <td><Badge value={b.status} /></td>
                                    <td><Badge value={b.paymentStatus} /></td>
                                    <td>
                                        <div className="flex gap-2">
                                            {b.status === "pending" ? (
                                                <>
                                                    <ActionButton action={setBookingStatus.bind(null, b._id, "confirmed")} success="Booking confirmed" className="btn-primary btn-sm">Confirm</ActionButton>
                                                    <ActionButton action={setBookingStatus.bind(null, b._id, "rejected")} success="Booking rejected" confirm="Reject this request?">Reject</ActionButton>
                                                </>
                                            ) : null}
                                            {b.status === "confirmed" && b.paymentStatus === "paid" ? (
                                                <ActionButton action={setBookingStatus.bind(null, b._id, "completed")} success="Booking completed">Mark Completed</ActionButton>
                                            ) : null}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </TableCard>
            )}
        </>
    )
}
