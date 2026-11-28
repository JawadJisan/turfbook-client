// ছোট ছোট UI অংশ: Avatar, Badge, StatCard, EmptyState, PageTitle, TableCard

// ছোট reusable component গুলো
import type { CurrentUser } from "@/lib/types"

export function Avatar({ user }: { user: Pick<CurrentUser, "name" | "image"> }) {
    return user.image ? (
        <img src={user.image} alt={user.name} className="size-9 rounded-full object-cover" />
    ) : (
        <span className="grid size-9 place-items-center rounded-full bg-emerald-100 font-bold text-emerald-700">
            {user.name.charAt(0).toUpperCase()}
        </span>
    )
}

// status -> রং
const BADGE: Record<string, string> = {
    pending: "bg-blue-100 text-blue-700",
    confirmed: "bg-indigo-100 text-indigo-700",
    completed: "bg-green-100 text-green-700",
    approved: "bg-green-100 text-green-700",
    paid: "bg-green-100 text-green-700",
    unpaid: "bg-amber-100 text-amber-700",
    rejected: "bg-red-100 text-red-700",
    blocked: "bg-red-100 text-red-700",
    cancelled: "bg-slate-200 text-slate-600",
    active: "bg-green-100 text-green-700",
}

export function Badge({ value }: { value: string }) {
    return (
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${BADGE[value] || "bg-slate-100"}`}>
            {value}
        </span>
    )
}

export function StatCard({ label, value }: { label: string; value: string | number }) {
    return (
        <div className="card p-5">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-1 text-3xl font-bold text-slate-900">{value}</p>
        </div>
    )
}

export function EmptyState({ message, children }: { message: string; children?: React.ReactNode }) {
    return (
        <div className="card flex flex-col items-center gap-3 p-10 text-center text-slate-500">
            <p>{message}</p>
            {children}
        </div>
    )
}

export function PageTitle({ title, children }: { title: string; children?: React.ReactNode }) {
    return (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h1 className="h-title">{title}</h1>
            {children}
        </div>
    )
}

export function TableCard({ children }: { children: React.ReactNode }) {
    return <div className="card overflow-x-auto">{children}</div>
}
