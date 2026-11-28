// নিজের booking; status দেখে Cancel বা Pay Now।
// action.bind(null, id) = id আগে থেকে বসানো function

import { ActionButton } from "@/components/action-button"
import { Badge, EmptyState, PageTitle, TableCard } from "@/components/ui"
import { cancelBooking } from "@/lib/actions/bookings"
import { startCheckout } from "@/lib/actions/payments"
import { getMyBookings } from "@/lib/api/bookings"
import Link from "next/link"

export default async function MyBookingsPage() {
    const bookings = await getMyBookings()

    return (
        <>
            <PageTitle title="My Bookings" />
            {bookings.length === 0 ? (
                <EmptyState message="You have no bookings yet.">
                    <Link href="/turfs" className="btn-primary">Browse Turfs</Link>
                </EmptyState>
            ) : (
                <TableCard>
                    <table className="table">
                        <thead><tr><th>Turf</th><th>Date & slot</th><th>Price</th><th>Status</th><th>Payment</th><th>Action</th></tr></thead>
                        <tbody>
                            {bookings.map((b) => (
                                <tr key={b._id}>
                                    <td><p className="font-semibold">{b.turfName}</p><p className="text-xs text-slate-500">{b.area}</p></td>
                                    <td>{b.date}<br /><span className="text-xs text-slate-500">{b.slot}</span></td>
                                    <td>${b.price}</td>
                                    <td><Badge value={b.status} /></td>
                                    <td><Badge value={b.paymentStatus} /></td>
                                    <td>
                                        {/* status অনুযায়ী শুধু বৈধ button দেখাই */}
                                        {b.status === "pending" ? (
                                            <ActionButton action={cancelBooking.bind(null, b._id)} success="Booking cancelled" confirm="Cancel this booking?">Cancel</ActionButton>
                                        ) : null}
                                        {b.status === "confirmed" && b.paymentStatus === "unpaid" ? (
                                            <ActionButton action={startCheckout.bind(null, b._id)} className="btn-primary btn-sm">Pay Now</ActionButton>
                                        ) : null}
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
