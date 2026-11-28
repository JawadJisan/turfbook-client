// public page-এর নিচের অংশ: logo, quick link, contact, social। কোনো state নেই, তাই server component

import Link from "next/link"

export function Footer() {
    return (
        <footer className="mt-16 bg-slate-900 text-slate-300">
            <div className="container-page grid gap-8 py-10 text-sm sm:grid-cols-3">
                <div>
                    <p className="text-lg font-bold text-white">⚽ TurfBook</p>
                    <p className="mt-2">Book your favourite turf in a few clicks.</p>
                </div>
                <div className="flex flex-col gap-1">
                    <p className="font-semibold text-white">Quick links</p>
                    <Link href="/">Home</Link>
                    <Link href="/turfs">Browse Turfs</Link>
                </div>
                <div>
                    <p className="font-semibold text-white">Contact</p>
                    <p>hello@turfbook.test</p>
                    <p>Dhaka, Bangladesh</p>
                    <p className="mt-2 flex gap-4">
                        <a href="https://x.com" target="_blank" rel="noreferrer">X</a>
                        <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
                    </p>
                </div>
            </div>
            <p className="border-t border-slate-800 py-4 text-center text-xs">© {new Date().getFullYear()} TurfBook</p>
        </footer>
    )
}
