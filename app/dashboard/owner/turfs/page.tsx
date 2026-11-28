// নিজের turf: availability, edit, delete

import { ActionButton } from "@/components/action-button"
import { Badge, EmptyState, PageTitle, TableCard } from "@/components/ui"
import { deleteTurf, setTurfActive } from "@/lib/actions/turfs"
import { getMyTurfs } from "@/lib/api/turfs"
import Link from "next/link"

export default async function MyTurfsPage() {
    const turfs = await getMyTurfs()

    return (
        <>
            <PageTitle title="My Turfs">
                <Link href="/dashboard/owner/turfs/new" className="btn-primary">Add Turf</Link>
            </PageTitle>
            {turfs.length === 0 ? (
                <EmptyState message="You have not added any turf." />
            ) : (
                <TableCard>
                    <table className="table">
                        <thead><tr><th>Turf</th><th>Sport</th><th>Price</th><th>Approval</th><th>Available</th><th>Actions</th></tr></thead>
                        <tbody>
                            {turfs.map((t) => (
                                <tr key={t._id}>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <img src={t.image} alt="" className="size-12 rounded bg-slate-200 object-cover" />
                                            <span className="font-semibold">{t.name}</span>
                                        </div>
                                    </td>
                                    <td>{t.sport}</td>
                                    <td>${t.pricePerSlot}</td>
                                    <td><Badge value={t.status} /></td>
                                    <td>
                                        <ActionButton action={setTurfActive.bind(null, t._id, !t.isActive)} success="Availability updated">{t.isActive ? "On" : "Off"}</ActionButton>
                                    </td>
                                    <td>
                                        <div className="flex gap-2">
                                            <Link href={`/dashboard/owner/turfs/${t._id}/edit`} className="btn-outline btn-sm">Edit</Link>
                                            <ActionButton action={deleteTurf.bind(null, t._id)} success="Turf deleted" confirm={`Delete ${t.name}?`} className="btn-danger btn-sm">Delete</ActionButton>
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
