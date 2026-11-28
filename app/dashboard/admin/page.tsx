// admin overview: সংখ্যা ও CSS bar chart

import { PageTitle, StatCard } from "@/components/ui"
import { getAdminStats } from "@/lib/api/admin"

export default async function AdminOverview() {
    const stats = await getAdminStats()
    // সবচেয়ে বড় মান = ১০০% চওড়া bar
    const max = Math.max(1, ...stats.bySport.map((s) => s.count))

    return (
        <>
            <PageTitle title="Admin Dashboard" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                <StatCard label="Users" value={stats.totalUsers} />
                <StatCard label="Turfs" value={stats.totalTurfs} />
                <StatCard label="Pending Turfs" value={stats.pendingTurfs} />
                <StatCard label="Bookings" value={stats.totalBookings} />
                <StatCard label="Revenue" value={`$${stats.revenue}`} />
            </div>

            {/* সহজ bar chart — কোনো library ছাড়া */}
            <section className="card mt-6 max-w-xl p-5">
                <h2 className="mb-4 font-bold">Turfs by sport</h2>
                {stats.bySport.map((s) => (
                    <div key={s.sport} className="mb-3 flex items-center gap-3 text-sm">
                        <span className="w-24">{s.sport}</span>
                        <div className="h-4 flex-1 rounded bg-slate-100">
                            <div className="h-4 rounded bg-emerald-600" style={{ width: `${(s.count / max) * 100}%` }} />
                        </div>
                        <span className="w-6 text-right">{s.count}</span>
                    </div>
                ))}
            </section>
        </>
    )
}
