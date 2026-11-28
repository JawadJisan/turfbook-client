// সব dashboard-এর common layout; login বাধ্যতামূলক

import { Sidebar } from "@/components/sidebar"
import { requireUser } from "@/lib/core/server"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
    const user = await requireUser()

    return (
        <div className="min-h-screen md:flex">
            <Sidebar user={user} />
            <main className="min-w-0 flex-1 p-4 sm:p-8">{children}</main>
        </div>
    )
}
