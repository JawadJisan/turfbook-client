// turf approve / reject / delete, status filter সহ

import { ActionButton } from "@/components/action-button"
import { Badge, EmptyState, PageTitle, TableCard } from "@/components/ui"
import { removeTurf, setTurfStatus } from "@/lib/actions/admin"
import { getAllTurfs } from "@/lib/api/admin"
import Link from "next/link"

const FILTERS = ["", "pending", "approved", "rejected"]

export default async function AdminTurfsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
    const { status = "" } = await searchParams
    const turfs = await getAllTurfs(status ? `status=${encodeURIComponent(status)}` : "")

    return (
        <>
            <PageTitle title="Manage Turfs">
                <div className="flex gap-2">
                    {FILTERS.map((f) => (
                        <Link key={f} href={f ? `?status=${f}` : "?"} className={f === status ? "btn-primary btn-sm" : "btn-outline btn-sm"}>
                            {f || "all"}
                        </Link>
                    ))}
                </div>
            </PageTitle>
            {turfs.length === 0 ? (
                <EmptyState message="No turfs found." />
            ) : (
                <TableCard>
                    <table className="table">
                        <thead><tr><th>Turf</th><th>Owner</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead>
                        <tbody>
                            {turfs.map((t) => (
                                <tr key={t._id}>
                                    <td><p className="font-semibold">{t.name}</p><p className="text-xs text-slate-500">{t.sport} · {t.area}</p></td>
                                    <td>{t.ownerName}</td>
                                    <td>${t.pricePerSlot}</td>
                                    <td><Badge value={t.status} /></td>
                                    <td>
                                        <div className="flex gap-2">
                                            {t.status !== "approved" ? (
                                                <ActionButton action={setTurfStatus.bind(null, t._id, "approved")} success="Turf approved" className="btn-primary btn-sm">Approve</ActionButton>
                                            ) : null}
                                            {t.status !== "rejected" ? (
                                                <ActionButton action={setTurfStatus.bind(null, t._id, "rejected")} success="Turf rejected" confirm={`Reject ${t.name}?`}>Reject</ActionButton>
                                            ) : null}
                                            <ActionButton action={removeTurf.bind(null, t._id)} success="Turf deleted" confirm={`Delete ${t.name}?`} className="btn-danger btn-sm">Delete</ActionButton>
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
