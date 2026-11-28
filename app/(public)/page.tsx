// Home page (server component): server-এই data এনে HTML বানায়

import { TurfCard } from "@/components/turf-card"
import { EmptyState } from "@/components/ui"
import { getTurfs } from "@/lib/api/turfs"
import { SPORTS } from "@/lib/types"
import Link from "next/link"

// build-এর সময় নয়, প্রতি request-এ নতুন data
export const dynamic = "force-dynamic"

const steps = ["Find a turf", "Pick a date & slot", "Owner confirms", "Pay online & play"]

export default async function HomePage() {
    // featured: database থেকে সর্বশেষ ৬টা approved turf
    const { items } = await getTurfs("limit=6&sort=newest")

    return (
        <>
            <section className="bg-linear-to-br from-emerald-700 to-slate-900 text-white">
                <div className="container-page py-20">
                    <h1 className="max-w-2xl text-4xl font-extrabold sm:text-5xl">Your game, your turf, your time.</h1>
                    <p className="mt-4 max-w-xl text-emerald-100">Book verified sports turfs near you and pay only after the owner confirms.</p>
                    <Link href="/turfs" className="btn mt-8 bg-white text-emerald-800 hover:bg-emerald-50">Explore Turfs</Link>
                </div>
            </section>

            <section className="container-page mt-14">
                <h2 className="h-title mb-6">Featured Turfs</h2>
                {items.length ? (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((turf) => <TurfCard key={turf._id} turf={turf} />)}
                    </div>
                ) : (
                    <EmptyState message="No turfs yet." />
                )}
            </section>

            <section className="container-page mt-14">
                <h2 className="h-title mb-6">Choose your sport</h2>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                    {SPORTS.map((sport) => (
                        <Link key={sport} href={`/turfs?sport=${sport}`} className="card p-6 text-center font-semibold hover:border-emerald-600">
                            {sport}
                        </Link>
                    ))}
                </div>
            </section>

            <section className="container-page mt-14">
                <h2 className="h-title mb-6">How TurfBook works</h2>
                <ol className="grid gap-4 md:grid-cols-4">
                    {steps.map((step, i) => (
                        <li key={step} className="card p-5">
                            <span className="text-2xl font-extrabold text-emerald-600">{i + 1}</span>
                            <p className="mt-2 font-semibold">{step}</p>
                        </li>
                    ))}
                </ol>
            </section>
        </>
    )
}
