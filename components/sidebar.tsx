// dashboard menu; role অনুযায়ী আলাদা

"use client"

import type { CurrentUser, Role } from "@/lib/types"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Avatar } from "./ui"

// Record<Role, ...> = প্রতিটা role-এর জন্য menu থাকতেই হবে
// role অনুযায়ী আলাদা menu
const MENU: Record<Role, { href: string; label: string }[]> = {
    player: [
        { href: "/dashboard/player", label: "Overview" },
        { href: "/dashboard/player/bookings", label: "My Bookings" },
        { href: "/dashboard/player/payments", label: "Payments" },
    ],
    owner: [
        { href: "/dashboard/owner", label: "Overview" },
        { href: "/dashboard/owner/turfs", label: "My Turfs" },
        { href: "/dashboard/owner/turfs/new", label: "Add Turf" },
        { href: "/dashboard/owner/bookings", label: "Booking Requests" },
    ],
    admin: [
        { href: "/dashboard/admin", label: "Overview" },
        { href: "/dashboard/admin/users", label: "Users" },
        { href: "/dashboard/admin/turfs", label: "Turfs" },
        { href: "/dashboard/admin/bookings", label: "Bookings" },
        { href: "/dashboard/admin/transactions", label: "Transactions" },
    ],
}

export function Sidebar({ user }: { user: CurrentUser }) {
    const pathname = usePathname()
    const [open, setOpen] = useState(false)
    const items = [...MENU[user.role], { href: "/dashboard/profile", label: "Profile" }, { href: "/", label: "← Back to Home" }]

    return (
        <aside className="border-b border-slate-200 bg-white p-4 md:w-60 md:shrink-0 md:border-r md:border-b-0">
            <div className="flex items-center gap-3">
                <Avatar user={user} />
                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{user.name}</p>
                    <p className="text-xs capitalize text-slate-500">{user.role}</p>
                </div>
                <button aria-label="Menu" className="cursor-pointer text-xl md:hidden" onClick={() => setOpen(!open)}>☰</button>
            </div>
            <nav className={`mt-4 flex-col gap-1 md:flex ${open ? "flex" : "hidden"}`}>
                {items.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={`rounded-lg px-3 py-2 text-sm font-medium ${pathname === item.href ? "bg-emerald-50 text-emerald-700" : "text-slate-600 hover:bg-slate-100"}`}
                    >
                        {item.label}
                    </Link>
                ))}
            </nav>
        </aside>
    )
}
