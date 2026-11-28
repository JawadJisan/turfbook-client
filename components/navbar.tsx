// useSession দিয়ে login অবস্থা অনুযায়ী menu

"use client"

import { signOut, useSession } from "@/lib/auth-client"
import type { CurrentUser } from "@/lib/types"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"
import { Avatar } from "./ui"

const links = [
    { href: "/", label: "Home" },
    { href: "/turfs", label: "Browse Turfs" },
]

export function Navbar() {
    const { data: session, isPending } = useSession()
    const user = session?.user as CurrentUser | undefined
    const pathname = usePathname()
    const router = useRouter()
    const [open, setOpen] = useState(false)

    // logout -> toast -> home
    const handleSignOut = async () => {
        await signOut()
        toast.success("Signed out")
        router.push("/")
        router.refresh()
    }

    const navLinks = links.map((link) => (
        <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className={`text-sm font-medium ${pathname === link.href ? "text-emerald-700" : "text-slate-600 hover:text-slate-900"}`}
        >
            {link.label}
        </Link>
    ))

    return (
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
            <nav className="container-page flex h-16 items-center justify-between gap-4">
                <Link href="/" className="text-lg font-extrabold text-emerald-700">⚽ TurfBook</Link>
                <div className="hidden gap-6 md:flex">{navLinks}</div>

                <div className="flex items-center gap-3">
                    {isPending ? null : user ? (
                        <details className="relative">
                            <summary className="cursor-pointer list-none"><Avatar user={user} /></summary>
                            <div className="card absolute right-0 mt-2 w-52 p-2 text-sm">
                                <p className="px-2 py-1 font-semibold">{user.name}</p>
                                <p className="px-2 pb-2 text-xs capitalize text-slate-500">{user.role}</p>
                                <Link href="/dashboard" className="block rounded px-2 py-1.5 hover:bg-slate-100">Dashboard</Link>
                                <Link href="/dashboard/profile" className="block rounded px-2 py-1.5 hover:bg-slate-100">Profile</Link>
                                <button onClick={handleSignOut} className="block w-full cursor-pointer rounded px-2 py-1.5 text-left text-red-600 hover:bg-red-50">Sign out</button>
                            </div>
                        </details>
                    ) : (
                        <>
                            <Link href="/sign-in" className="btn-outline btn-sm">Sign In</Link>
                            <Link href="/sign-up" className="btn-primary btn-sm">Sign Up</Link>
                        </>
                    )}
                    <button aria-label="Menu" className="cursor-pointer text-xl md:hidden" onClick={() => setOpen(!open)}>☰</button>
                </div>
            </nav>
            {open ? <div className="container-page flex flex-col gap-3 pb-4 md:hidden">{navLinks}</div> : null}
        </header>
    )
}
