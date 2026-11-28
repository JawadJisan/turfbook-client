// user খোঁজা, role বদল, block। নিজের উপর কোনো button নেই

import { ActionButton } from "@/components/action-button"
import { Avatar, Badge, PageTitle, TableCard } from "@/components/ui"
import { setUserBlocked, setUserRole } from "@/lib/actions/admin"
import { getAllUsers } from "@/lib/api/admin"
import { requireRole } from "@/lib/core/server"
import type { Role } from "@/lib/types"

const ROLES: Role[] = ["player", "owner", "admin"]

export default async function AdminUsersPage({ searchParams }: { searchParams: Promise<{ search?: string; role?: string }> }) {
    const admin = await requireRole("admin")
    const params = await searchParams
    const users = await getAllUsers(new URLSearchParams(params as Record<string, string>).toString())

    return (
        <>
            <PageTitle title="Manage Users" />
            <form className="mb-4 flex flex-wrap gap-3">
                <input className="input max-w-xs" name="search" placeholder="Search name or email" defaultValue={params.search} />
                <select className="input max-w-40" name="role" defaultValue={params.role || ""}>
                    <option value="">All roles</option>
                    {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
                <button className="btn-primary">Filter</button>
            </form>
            <TableCard>
                <table className="table">
                    <thead><tr><th>User</th><th>Role</th><th>Joined</th><th>Status</th><th>Change role</th><th>Access</th></tr></thead>
                    <tbody>
                        {users.map((u) => (
                            <tr key={u._id}>
                                <td>
                                    <div className="flex items-center gap-3">
                                        <Avatar user={u} />
                                        <div><p className="font-semibold">{u.name}</p><p className="text-xs text-slate-500">{u.email}</p></div>
                                    </div>
                                </td>
                                <td className="capitalize">{u.role}</td>
                                <td>{new Date(u.createdAt).toLocaleDateString("en-GB")}</td>
                                <td><Badge value={u.isBlocked ? "blocked" : "active"} /></td>
                                {/* নিজের role বা access বদলানো যাবে না */}
                                <td>
                                    {u._id !== admin.id ? (
                                        <div className="flex gap-1">
                                            {ROLES.filter((r) => r !== u.role).map((r) => (
                                                <ActionButton key={r} action={setUserRole.bind(null, u._id, r)} success="Role updated" confirm={`Make ${u.name} ${r}?`}>
                                                    {r}
                                                </ActionButton>
                                            ))}
                                        </div>
                                    ) : "You"}
                                </td>
                                <td>
                                    {u._id !== admin.id ? (
                                        <ActionButton
                                            action={setUserBlocked.bind(null, u._id, !u.isBlocked)} success="Access updated"
                                            confirm={`${u.isBlocked ? "Unblock" : "Block"} ${u.name}?`}
                                        >
                                            {u.isBlocked ? "Unblock" : "Block"}
                                        </ActionButton>
                                    ) : null}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </TableCard>
        </>
    )
}
